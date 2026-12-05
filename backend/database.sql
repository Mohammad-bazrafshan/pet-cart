-- =====================================================
-- PetCard Clean Consolidated Database Schema (PostgreSQL)
-- =====================================================

CREATE EXTENSION IF NOT EXISTS btree_gist;

-- 0. DROP EXISTING TABLES (Reverse dependency order)
DROP TABLE IF EXISTS service_provider_bookings CASCADE;
DROP TABLE IF EXISTS service_provider_schedules CASCADE;
DROP TABLE IF EXISTS provider_cooperation_requests CASCADE;
DROP TABLE IF EXISTS service_providers CASCADE;
DROP TABLE IF EXISTS veterinarian_applications CASCADE;
DROP TABLE IF EXISTS veterinarian_cooperation_requests CASCADE;
DROP TABLE IF EXISTS clinic_cooperation_requests CASCADE;
DROP TABLE IF EXISTS reminders CASCADE;
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS veterinarians CASCADE;
DROP TABLE IF EXISTS clinics CASCADE;
DROP TABLE IF EXISTS vaccinations CASCADE;
DROP TABLE IF EXISTS medical_records CASCADE;
DROP TABLE IF EXISTS pets CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 1. USERS
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'owner'
        CHECK (role IN ('owner', 'veterinarian', 'admin', 'trainer', 'walker')),
    approval_status VARCHAR(20) NOT NULL DEFAULT 'approved'
        CHECK (approval_status IN ('pending', 'approved', 'rejected')),
    phone VARCHAR(20),
    province VARCHAR(100),
    city VARCHAR(100),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. PETS
CREATE TABLE pets (
    id SERIAL PRIMARY KEY,
    owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    breed VARCHAR(100),
    age INTEGER,
    weight DECIMAL(5,2),
    gender VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. MEDICAL RECORDS
CREATE TABLE medical_records (
    id SERIAL PRIMARY KEY,
    pet_id INTEGER NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    record_type VARCHAR(50) NOT NULL,
    record_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. VACCINATIONS
CREATE TABLE vaccinations (
    id SERIAL PRIMARY KEY,
    pet_id INTEGER NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
    vaccine_name VARCHAR(100) NOT NULL,
    vaccination_date DATE NOT NULL,
    next_due_date DATE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. CLINICS
CREATE TABLE clinics (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    manager_name VARCHAR(150),
    phone VARCHAR(30),
    province VARCHAR(100),
    city VARCHAR(100),
    address TEXT,
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    vet_license_number VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_clinics_city_province ON clinics (province, city);

-- 6. VETERINARIANS
CREATE TABLE veterinarians (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    clinic_id INTEGER NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
    full_name VARCHAR(150),
    phone VARCHAR(30),
    license_number VARCHAR(50),
    specialty VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_veterinarian_clinic UNIQUE (id, clinic_id)
);

-- 7. APPOINTMENTS
CREATE TABLE appointments (
    id SERIAL PRIMARY KEY,
    pet_id INTEGER NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
    clinic_id INTEGER NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
    veterinarian_id INTEGER NOT NULL REFERENCES veterinarians(id) ON DELETE CASCADE,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_appointment_vet_clinic
        FOREIGN KEY (veterinarian_id, clinic_id)
        REFERENCES veterinarians (id, clinic_id)
        ON DELETE CASCADE
);

CREATE UNIQUE INDEX unique_active_veterinarian_appointment
ON appointments (veterinarian_id, appointment_date, appointment_time)
WHERE status IN ('pending', 'confirmed');

-- 8. REMINDERS
CREATE TABLE reminders (
    id SERIAL PRIMARY KEY,
    pet_id INTEGER NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    reminder_date DATE NOT NULL,
    type VARCHAR(30) NOT NULL
        CHECK (type IN ('vaccination', 'medication', 'checkup', 'other')),
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. CLINIC COOPERATION REQUESTS
CREATE TABLE clinic_cooperation_requests (
    id SERIAL PRIMARY KEY,
    clinic_name VARCHAR(150) NOT NULL,
    manager_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    province VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    address TEXT,
    vet_license_number VARCHAR(50),
    license_document_path TEXT,
    vet_full_name VARCHAR(150),
    vet_phone VARCHAR(30),
    vet_specialty VARCHAR(150),
    email VARCHAR(254),
    password_hash TEXT,
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. VETERINARIAN COOPERATION REQUESTS
CREATE TABLE veterinarian_cooperation_requests (
    id SERIAL PRIMARY KEY,
    veterinarian_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    clinic_id INTEGER NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (veterinarian_user_id, clinic_id)
);

CREATE INDEX idx_vet_cooperation_clinic_status
ON veterinarian_cooperation_requests (clinic_id, status);

CREATE INDEX idx_vet_cooperation_user
ON veterinarian_cooperation_requests (veterinarian_user_id);

-- 11. VETERINARIAN APPLICATIONS
CREATE TABLE veterinarian_applications (
    id SERIAL PRIMARY KEY,
    clinic_id INTEGER REFERENCES clinics(id) ON DELETE CASCADE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(254),
    password_hash TEXT,
    phone VARCHAR(30) NOT NULL,
    license_number VARCHAR(50) NOT NULL,
    specialty VARCHAR(150) NOT NULL,
    province VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    work_type VARCHAR(50),
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_veterinarian_applications_status
ON veterinarian_applications (status);

CREATE INDEX idx_veterinarian_applications_clinic_status
ON veterinarian_applications (clinic_id, status);

CREATE INDEX idx_veterinarian_applications_email_status
ON veterinarian_applications (LOWER(email), status);

-- 12. SERVICE PROVIDERS (Trainers & Walkers)
CREATE TABLE service_providers (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    provider_type VARCHAR(20) NOT NULL
        CHECK (provider_type IN ('trainer', 'walker')),
    phone VARCHAR(20),
    province VARCHAR(100),
    city VARCHAR(100),
    address TEXT,
    bio TEXT,
    experience_years INTEGER NOT NULL DEFAULT 0 CHECK (experience_years >= 0),
    specialties TEXT[] NOT NULL DEFAULT '{}',
    price NUMERIC(12, 2) CHECK (price IS NULL OR price >= 0),
    price_unit VARCHAR(30),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_service_providers_type ON service_providers(provider_type);
CREATE INDEX idx_service_providers_city ON service_providers(city);

-- 13. PROVIDER COOPERATION REQUESTS
CREATE TABLE provider_cooperation_requests (
    id SERIAL PRIMARY KEY,
    provider_type VARCHAR(20) NOT NULL
        CHECK (provider_type IN ('trainer', 'walker')),
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(254) NOT NULL,
    password_hash TEXT NOT NULL,
    phone VARCHAR(30) NOT NULL,
    province VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    address TEXT,
    bio TEXT,
    experience_years INTEGER NOT NULL DEFAULT 0 CHECK (experience_years >= 0),
    specialties TEXT[] NOT NULL DEFAULT '{}',
    price NUMERIC(12, 2) CHECK (price IS NULL OR price >= 0),
    price_unit VARCHAR(30),
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

CREATE INDEX idx_provider_cooperation_requests_status
ON provider_cooperation_requests(status);

CREATE INDEX idx_provider_cooperation_requests_type
ON provider_cooperation_requests(provider_type);

-- 14. SERVICE PROVIDER SCHEDULES
CREATE TABLE service_provider_schedules (
    id SERIAL PRIMARY KEY,
    service_provider_id INTEGER NOT NULL REFERENCES service_providers(id) ON DELETE CASCADE,
    day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
    start_time TIME,
    end_time TIME,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_provider_schedule_day
        UNIQUE (service_provider_id, day_of_week),
    CONSTRAINT valid_schedule_times
        CHECK (
            (is_available = FALSE)
            OR (start_time IS NOT NULL AND end_time IS NOT NULL AND start_time < end_time)
        )
);

-- 15. SERVICE PROVIDER BOOKINGS
CREATE TABLE service_provider_bookings (
    id BIGSERIAL PRIMARY KEY,
    service_provider_id INTEGER NOT NULL REFERENCES service_providers(id) ON DELETE RESTRICT,
    customer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    booking_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT valid_booking_time CHECK (start_time < end_time),
    CONSTRAINT no_overlapping_provider_bookings
        EXCLUDE USING gist (
            service_provider_id WITH =,
            tsrange(booking_date + start_time, booking_date + end_time, '[)') WITH &&
        )
        WHERE (status IN ('pending', 'confirmed'))
);

CREATE INDEX idx_provider_bookings_date
ON service_provider_bookings (service_provider_id, booking_date);

-- =====================================================
-- INITIAL SEED DATA (Clinic & Test Veterinarian)
-- =====================================================

INSERT INTO users (name, email, password, role)
VALUES (
    'دکتر علی رضایی',
    'vet.test@petcard.com',
    '$2b$10$2whyv56mRCaJUCKBDR1SiOcRslyp4znteSSXhLRHFUZc7N3PXsfaS',
    'veterinarian'
);

INSERT INTO clinics (name, phone, province, city, address, description)
VALUES (
    'کلینیک دامپزشکی پت‌کارت',
    '02112345678',
    'تهران',
    'تهران',
    'تهران، خیابان ولیعصر',
    'کلینیک آزمایشی برای تست سیستم PetCard'
);

INSERT INTO veterinarians (user_id, clinic_id, full_name, specialty)
VALUES (
    (SELECT id FROM users WHERE email = 'vet.test@petcard.com'),
    (SELECT id FROM clinics WHERE name = 'کلینیک دامپزشکی پت‌کارت'),
    'دکتر علی رضایی',
    'حیوانات خانگی'
);






CREATE TABLE IF NOT EXISTS refresh_tokens (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(64) NOT NULL UNIQUE,
  expires_at TIMESTAMP NOT NULL,
  revoked_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user_id ON refresh_tokens(user_id);