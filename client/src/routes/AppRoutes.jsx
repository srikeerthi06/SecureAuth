import { Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import PasskeySetup from "../pages/PasskeySetup";
import PasskeyLogin from "../pages/PasskeyLogin";
import OtpVerification from "../pages/OtpVerification";
import AdminDashboard from "../pages/AdminDashboard";
import SecurityTesting from "../pages/SecurityTesting";
import SecurityCenter from "../pages/SecurityCenter";
import ChangePassword from "../pages/ChangePassword";
import ChangeEmail from "../pages/ChangeEmail";
import TrustedDevices from "../pages/TrustedDevices";
import Passkeys from "../pages/Passkeys";
import LoginHistory from "../pages/LoginHistory";
import RecoverySetup from "../pages/RecoverySetup";
import RecoveryVerify from "../pages/RecoveryVerify";
import Sessions from "../pages/Sessions";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      

<Route path="/login/otp" element={<OtpVerification />} />
<Route path="/login/passkey" element={<PasskeyLogin />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
  path="/security-test"
  element={
    <ProtectedRoute>
      <SecurityTesting />
    </ProtectedRoute>
  }
/>
<Route
  path="/security/change-password"
  element={
    <ProtectedRoute>
      <ChangePassword />
    </ProtectedRoute>
  }
/>

<Route
  path="/security/change-email"
  element={
    <ProtectedRoute>
      <ChangeEmail />
    </ProtectedRoute>
  }
/>

<Route
  path="/trusted-devices"
  element={
    <ProtectedRoute>
      <TrustedDevices />
    </ProtectedRoute>
  }
/>

<Route
  path="/passkeys"
  element={
    <ProtectedRoute>
      <Passkeys />
    </ProtectedRoute>
  }
/>

<Route
  path="/login-history"
  element={
    <ProtectedRoute>
      <LoginHistory />
    </ProtectedRoute>
  }
/>
<Route
  path="/sessions"
  element={
    <ProtectedRoute>
      <Sessions />
    </ProtectedRoute>
  }
/>
<Route
  path="/security"
  element={
    <ProtectedRoute>
      <SecurityCenter />
    </ProtectedRoute>
  }
/>
      <Route path="/passkey/setup" element={<PasskeySetup />} />
      <Route
  path="/admin"
  element={<AdminDashboard />}
/>
<Route path="/recovery-setup" element={<RecoverySetup />} />
  <Route path="/recover" element={<RecoveryVerify />} />
    </Routes>
  );
}

export default AppRoutes;