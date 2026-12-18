import { createBrowserRouter } from "react-router-dom";
import EditPet from "../pages/owner/EditPet";
import Landing from "../pages/Landing";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import PetProfile from "../pages/owner/PetProfile";
import OwnerLayout from "../layouts/OwnerLayout";
import Dashboard from "../pages/owner/Dashboard";
import Pets from "../pages/owner/Pets";
import Appointments from "../pages/owner/Appointments";
import Reminders from "../pages/owner/Reminders";
import AddPet from "../pages/owner/AddPet";
import ProtectedRoute from "../components/common/ProtectedRoute";
import ClinicLayout from "../layouts/ClinicLayout";
import ClinicDashboard from "../pages/clinic/Dashboard";
import ClinicAppointments from "../pages/clinic/Appointments";
import ClinicPatients from "../pages/clinic/Patients";
import ClinicPatientProfile from "../pages/clinic/PatientProfile";
import RoleProtectedRoute from "../components/common/RoleProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/Dashboard";
import AdminUsers from "../pages/admin/Users";
import AdminClinics from "../pages/admin/Clinics";
import AdminClinicDetails from "../pages/admin/ClinicDetails";
import CreateClinic from "../pages/admin/CreateClinic";
import EditClinic from "../pages/admin/EditClinic";
// صفحه جدید همکاری کلینیک
import ClinicCooperationPage from "../pages/ClinicCooperationPage";
import CooperationRequests from "../pages/admin/CooperationRequests";
import CreateVeterinarian from "../pages/admin/CreateVeterinarian";
import VeterinarianCooperation from "../pages/VeterinarianCooperation";
import VeterinarianApplications from "../pages/clinic/VeterinarianApplications";
import Providers from "../pages/admin/ProviderCooperationRequests";
import ProviderCooperationPage from "../pages/ProviderCooperationPage";
import ServiceProviderLayout from "../layouts/ServiceProviderLayout";
import ServiceProviderDashboard from "../pages/provider/ServiceProviderDashboard";
import ServiceProviderProfile from "../pages/provider/ServiceProviderProfile";
import ServiceProviderSchedule from "../pages/provider/ServiceProviderSchedule";
import ServiceProviderBookings from "../pages/provider/ServiceProviderBookings";
import ServiceBookings from "../pages/owner/ServiceBookings";
import ServiceProviders from "../pages/owner/ServiceProviders";
import ServiceProviderDetails from "../pages/owner/ServiceProviderDetails";
import OwnerProfile from "../pages/owner/OwnerProfile";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import AppointmentPending from "../pages/owner/AppointmentPending";
const router = createBrowserRouter([
  {
    element: <RoleProtectedRoute allowedRoles={["veterinarian"]} />,
    children: [
      {
        path: "/clinic",
        element: <ClinicLayout />,
        children: [
          { index: true, element: <ClinicDashboard /> },
          {
            path: "appointments",
            element: <ClinicAppointments />,
          },
          {
            path: "patients",
            element: <ClinicPatients />,
          },
          {
            path: "patients/:id",
            element: <ClinicPatientProfile />,
          },
          {
            path: "veterinarian-applications",
            element: <VeterinarianApplications />,
          },
        ],
      },
    ],
  },

  {
    element: <RoleProtectedRoute allowedRoles={["admin"]} />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: "users", element: <AdminUsers /> },
          { path: "clinics", element: <AdminClinics /> },
          {
            path: "clinics/:id",
            element: <AdminClinicDetails />,
          },
          {
            path: "clinics/new",
            element: <CreateClinic />,
          },
          {
            path: "clinics/:id/edit",
            element: <EditClinic />,
          },
          {
            path: "cooperation-requests",
            element: <CooperationRequests />,
          },
          {
            path: "veterinarians/new",
            element: <CreateVeterinarian />,
          },
          {
            path: "providers",
            element: <Providers />,
          },
        ],
      },
    ],
  },

  {
    path: "/",
    element: <Landing />,
  },

  {
    path: "/clinic-cooperation",
    element: <ClinicCooperationPage />,
  },

  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/veterinarian-cooperation",
    element: <VeterinarianCooperation />,
  },
  {
    path: "/provider-cooperation",
    element: <ProviderCooperationPage />,
  },

  {
    element: <RoleProtectedRoute allowedRoles={["trainer"]} />,
    children: [
      {
        path: "/trainer",
        element: <ServiceProviderLayout providerType="trainer" />,
        children: [
          {
            index: true,
            element: <ServiceProviderDashboard providerType="trainer" />,
          },
          {
            path: "profile",
            element: <ServiceProviderProfile />,
          },
          {
            path: "schedule",
            element: <ServiceProviderSchedule />,
          },
          {
            path: "bookings",
            element: <ServiceProviderBookings />,
          },
        ],
      },
    ],
  },

  {
    element: <RoleProtectedRoute allowedRoles={["walker"]} />,
    children: [
      {
        path: "/walker",
        element: <ServiceProviderLayout providerType="walker" />,
        children: [
          {
            index: true,
            element: <ServiceProviderDashboard providerType="walker" />,
          },
          {
            path: "profile",
            element: <ServiceProviderProfile />,
          },
          {
            path: "schedule",
            element: <ServiceProviderSchedule />,
          },
          {
            path: "bookings",
            element: <ServiceProviderBookings />,
          },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <OwnerLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: "pets/new", element: <AddPet /> },
          { path: "pets", element: <Pets /> },
          { path: "pets/:id", element: <PetProfile /> },
          { path: "appointments", element: <Appointments /> },
          { path: "reminders", element: <Reminders /> },
          {
            path: "pets/:id/edit",
            element: <EditPet />,
          },
          {
            path: "service-bookings",
            element: <ServiceBookings />,
          },
         
          { path: "service-providers", element: <ServiceProviders /> },
          {
            path: "service-providers/:id",
            element: <ServiceProviderDetails />,
          },
          { path: "profile", element: <OwnerProfile /> },
          { path: "appointments/pending", element: <AppointmentPending /> },
        ],
      },
    ],
  },
]);

export default router;
