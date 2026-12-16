import { Router, type Response } from "express";
import type { Pool, PoolClient } from "pg";
import pool from "../db";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { randomBytes, createHash } from "crypto";
import { Resend } from "resend";

import {
  authenticateToken,
  verifyCsrfToken,
  type AuthRequest,
} from "../middleware/auth.middleware";

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

const isProduction = process.env.NODE_ENV === "production";

const ACCESS_TOKEN_MAX_AGE = 15 * 60 * 1000; // ۱۵ دقیقه
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // ۷ روز

function hashToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

function setAuthCookies(
  res: Response,
  accessToken: string,
  refreshToken: string,
  csrfToken: string,
) {
  res.cookie("access_token", accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });

  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });

  // کوکی غیر httpOnly تا فرانت‌اند آن را بخواند و در هدر X-CSRF-Token ارسال کند
  res.cookie("csrf_token", csrfToken, {
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
}

function clearAuthCookies(res: Response) {
  const baseOptions = {
    secure: isProduction,
    sameSite: "lax" as const,
    path: "/",
  };

  res.clearCookie("access_token", { ...baseOptions, httpOnly: true });
  res.clearCookie("refresh_token", { ...baseOptions, httpOnly: true });
  res.clearCookie("csrf_token", { ...baseOptions, httpOnly: false });
}

async function issueSessionTokens(
  res: Response,
  user: { id: number; email: string; role: string },
  db: Pool | PoolClient = pool,
) {
  const accessToken = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET!,
    {
      expiresIn: "15m",
    },
  );

  const rawRefreshToken = randomBytes(48).toString("hex");
  const refreshTokenHash = hashToken(rawRefreshToken);
  const csrfToken = randomBytes(32).toString("hex");

  await db.query(
    `
    INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
    VALUES ($1, $2, NOW() + INTERVAL '7 days')
    `,
    [user.id, refreshTokenHash],
  );

  setAuthCookies(res, accessToken, rawRefreshToken, csrfToken);
}

// ================= REGISTER =================

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "لطفاً تمام فیلدها را تکمیل کنید.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "رمز عبور باید حداقل ۸ کاراکتر باشد.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await pool.query(
      "SELECT id FROM users WHERE LOWER(email) = $1",
      [normalizedEmail],
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        message: "این ایمیل قبلاً ثبت شده است.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // ثبت‌نام عمومی فقط حساب صاحب حیوان ایجاد می‌کند.
    // نقش‌های دیگر از طریق مسیرهای اختصاصی و کنترل‌شده ایجاد می‌شوند.
    const result = await pool.query(
      `
      INSERT INTO users (name, email, password, role)
      VALUES ($1, $2, $3, 'owner')
      RETURNING id, name, email, role, approval_status
      `,
      [name.trim(), normalizedEmail, hashedPassword],
    );

    const newUser = result.rows[0];

    await issueSessionTokens(res, newUser);

    return res.status(201).json({
      user: newUser,
    });
  } catch (error) {
    console.error("Register error:", error);

    return res.status(500).json({
      message: "ثبت‌نام با خطا مواجه شد.",
    });
  }
});

// ================= LOGIN =================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "ایمیل و گذرواژه الزامی هستند.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const result = await pool.query(
      `
      SELECT
        id,
        name,
        email,
        password,
        role,
        approval_status
      FROM users
      WHERE LOWER(email) = $1
      `,
      [normalizedEmail],
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "ایمیل یا رمز عبور اشتباه است.",
      });
    }

    const user = result.rows[0];

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "ایمیل یا رمز عبور اشتباه است.",
      });
    }

    await issueSessionTokens(res, user);

    return res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        approval_status: user.approval_status,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "ورود با خطا مواجه شد.",
    });
  }
});

// ================= REFRESH TOKEN =================

router.post("/refresh", verifyCsrfToken, async (req, res) => {
  const rawRefreshToken: unknown = req.cookies?.refresh_token;

  if (typeof rawRefreshToken !== "string" || !rawRefreshToken) {
    clearAuthCookies(res);
    return res.status(401).json({
      message: "نشست کاربری منقضی شده است. لطفاً دوباره وارد شوید.",
    });
  }

  const tokenHash = hashToken(rawRefreshToken);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const tokenResult = await client.query(
      `
      SELECT rt.id, rt.user_id, u.email, u.role
      FROM refresh_tokens rt
      JOIN users u ON u.id = rt.user_id
      WHERE rt.token_hash = $1
        AND rt.revoked_at IS NULL
        AND rt.expires_at > NOW()
      FOR UPDATE OF rt
      `,
      [tokenHash],
    );

    if (tokenResult.rows.length === 0) {
      await client.query("ROLLBACK");
      clearAuthCookies(res);

      return res.status(401).json({
        message: "توکن تمدید نامعتبر یا منقضی شده است.",
      });
    }

    const session = tokenResult.rows[0];

    // ابطال توکن قبلی و صدور جفت توکن جدید (Token Rotation)
    await client.query(
      `
      UPDATE refresh_tokens
      SET revoked_at = NOW()
      WHERE id = $1
      `,
      [session.id],
    );

    await issueSessionTokens(
      res,
      {
        id: session.user_id,
        email: session.email,
        role: session.role,
      },
      client,
    );

    await client.query("COMMIT");

    return res.json({
      message: "توکن دسترسی با موفقیت تمدید شد.",
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Refresh token error:", error);

    return res.status(500).json({
      message: "تمدید نشست کاربری با خطا مواجه شد.",
    });
  } finally {
    client.release();
  }
});

// ================= LOGOUT =================

router.post("/logout", verifyCsrfToken, async (req, res) => {
  try {
    const rawRefreshToken: unknown = req.cookies?.refresh_token;

    if (typeof rawRefreshToken === "string" && rawRefreshToken) {
      const tokenHash = hashToken(rawRefreshToken);

      await pool.query(
        `
        UPDATE refresh_tokens
        SET revoked_at = NOW()
        WHERE token_hash = $1 AND revoked_at IS NULL
        `,
        [tokenHash],
      );
    }

    clearAuthCookies(res);

    return res.json({
      message: "خروج با موفقیت انجام شد.",
    });
  } catch (error) {
    console.error("Logout error:", error);
    clearAuthCookies(res);

    return res.status(500).json({
      message: "خروج از حساب با خطا مواجه شد.",
    });
  }
});

// ================= CURRENT USER =================

router.get("/me", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message: "کاربر احراز هویت نشده است.",
      });
    }

    const result = await pool.query(
      `
      SELECT
        id,
        name,
        email,
        role,
        approval_status,
        phone,
        province,
        city,
        address
      FROM users
      WHERE id = $1
      `,
      [userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "کاربر پیدا نشد.",
      });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      message: "دریافت اطلاعات کاربر با خطا مواجه شد.",
    });
  }
});

// ================= UPDATE PROFILE =================

router.patch(
  "/me",
  authenticateToken,
  verifyCsrfToken,
  async (req: AuthRequest, res) => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          message: "ابتدا وارد حساب کاربری شوید.",
        });
      }

      // این فرم برای پروفایل صاحب حیوان است.
      if (req.user?.role !== "owner") {
        return res.status(403).json({
          message: "شما به این بخش دسترسی ندارید.",
        });
      }

      const { phone, province, city, address } = req.body;

      const fields = { phone, province, city, address };

      for (const [key, value] of Object.entries(fields)) {
        if (value !== undefined && typeof value !== "string") {
          return res.status(400).json({
            message: `مقدار فیلد ${key} معتبر نیست.`,
          });
        }
      }

      const normalized = {
        phone: (phone ?? "").trim(),
        province: (province ?? "").trim(),
        city: (city ?? "").trim(),
        address: (address ?? "").trim(),
      };

      if (
        normalized.phone.length > 20 ||
        normalized.province.length > 100 ||
        normalized.city.length > 100 ||
        normalized.address.length > 2000
      ) {
        return res.status(400).json({
          message: "طول یکی از فیلدها بیش از حد مجاز است.",
        });
      }

      const result = await pool.query(
        `
        UPDATE users
        SET
          phone = $1,
          province = $2,
          city = $3,
          address = $4
        WHERE id = $5
        RETURNING
          id,
          name,
          email,
          role,
          approval_status,
          phone,
          province,
          city,
          address
        `,
        [
          normalized.phone || null,
          normalized.province || null,
          normalized.city || null,
          normalized.address || null,
          userId,
        ],
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: "کاربر پیدا نشد.",
        });
      }

      return res.json({
        message: "اطلاعات پروفایل با موفقیت ذخیره شد.",
        user: result.rows[0],
      });
    } catch (error) {
      console.error("Update profile error:", error);

      return res.status(500).json({
        message: "ذخیره اطلاعات پروفایل با خطا مواجه شد.",
      });
    }
  },
);

/* ================= FORGOT PASSWORD ================= */

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        message: "لطفاً ایمیل خود را وارد کنید.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const result = await pool.query(
      `SELECT id, email FROM users WHERE LOWER(email) = $1`,
      [normalizedEmail],
    );

    // برای جلوگیری از افشای وجود حساب، پاسخ در هر دو حالت یکسان است.
    if (result.rows.length === 0) {
      return res.json({
        message:
          "اگر حسابی با این ایمیل وجود داشته باشد، لینک بازیابی ارسال خواهد شد.",
      });
    }

    const user = result.rows[0];

    const rawToken = randomBytes(32).toString("hex");
    const tokenHash = hashToken(rawToken);

    // توکن‌های استفاده‌نشده قبلی این کاربر باطل می‌شوند.
    await pool.query(
      `
      UPDATE password_reset_tokens
      SET used_at = NOW()
      WHERE user_id = $1 AND used_at IS NULL
      `,
      [user.id],
    );

    // اعتبار لینک: ۳۰ دقیقه
    await pool.query(
      `
      INSERT INTO password_reset_tokens
        (user_id, token_hash, expires_at)
      VALUES ($1, $2, NOW() + INTERVAL '30 minutes')
      `,
      [user.id, tokenHash],
    );

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const frontendUrl = process.env.FRONTEND_URL;

    if (!apiKey || !fromEmail || !frontendUrl) {
      throw new Error("Email environment variables are missing");
    }

    const resend = new Resend(apiKey);

    const resetUrl =
      `${frontendUrl.replace(/\/+$/, "")}/reset-password` +
      `?token=${rawToken}`;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: user.email,
      subject: "بازیابی رمز عبور PetCard",
      html: `
        <div dir="rtl" style="font-family:Tahoma,Arial,sans-serif">
          <h2>بازیابی رمز عبور PetCard</h2>
          <p>برای تعیین رمز عبور جدید روی دکمه زیر کلیک کنید.</p>
          <p>
            <a href="${resetUrl}"
               style="display:inline-block;padding:12px 24px;
                      background:#2563eb;color:white;
                      text-decoration:none;border-radius:8px">
              تعیین رمز عبور جدید
            </a>
          </p>
          <p>این لینک تا ۳۰ دقیقه معتبر است و فقط یک بار استفاده می‌شود.</p>
          <p>اگر این درخواست را شما ثبت نکرده‌اید، این ایمیل را نادیده بگیرید.</p>
        </div>
      `,
    });

    if (error) {
      throw new Error(`Resend email error: ${error.message}`);
    }

    return res.json({
      message:
        "اگر حسابی با این ایمیل وجود داشته باشد، لینک بازیابی ارسال خواهد شد.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      message: "ارسال درخواست بازیابی با خطا مواجه شد.",
    });
  }
});

/* ================= RESET PASSWORD ================= */

router.post("/reset-password", async (req, res) => {
  const { token, password } = req.body;

  if (
    typeof token !== "string" ||
    !/^[a-f0-9]{64}$/i.test(token) ||
    typeof password !== "string" ||
    password.length < 8
  ) {
    return res.status(400).json({
      message: "لینک بازیابی یا رمز عبور معتبر نیست.",
    });
  }

  const tokenHash = hashToken(token);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `
      SELECT id, user_id
      FROM password_reset_tokens
      WHERE token_hash = $1
        AND used_at IS NULL
        AND expires_at > NOW()
      FOR UPDATE
      `,
      [tokenHash],
    );

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(400).json({
        message: "لینک بازیابی نامعتبر یا منقضی شده است.",
      });
    }

    const resetToken = result.rows[0];
    const hashedPassword = await bcrypt.hash(password, 10);

    await client.query(
      `UPDATE users SET password = $1 WHERE id = $2`,
      [hashedPassword, resetToken.user_id],
    );

    await client.query(
      `
      UPDATE password_reset_tokens
      SET used_at = NOW()
      WHERE id = $1
      `,
      [resetToken.id],
    );

    // سایر لینک‌های بازیابی این کاربر نیز باطل می‌شوند.
    await client.query(
      `
      UPDATE password_reset_tokens
      SET used_at = NOW()
      WHERE user_id = $1 AND used_at IS NULL
      `,
      [resetToken.user_id],
    );

    // ابطال تمام نشست‌های فعال کاربر پس از تغییر رمز عبور
    await client.query(
      `
      UPDATE refresh_tokens
      SET revoked_at = NOW()
      WHERE user_id = $1 AND revoked_at IS NULL
      `,
      [resetToken.user_id],
    );

    await client.query("COMMIT");

    return res.json({
      message: "رمز عبور با موفقیت تغییر کرد.",
    });
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Reset password error:", error);

    return res.status(500).json({
      message: "تغییر رمز عبور با خطا مواجه شد.",
    });
  } finally {
    client.release();
  }
});

export default router;