import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";
import { getDeviceInfo } from "../utils/deviceFingerprint";
import { register } from "../services/authService";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    adminCode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const deviceInfo = await getDeviceInfo();

      console.log("Sending to backend:", {
        ...form,
        deviceInfo,
      });

      await register({
        ...form,
        deviceInfo,
      });

      alert("Registration Successful");

      navigate("/passkey/setup", {
        state: {
          email: form.email,
        },
      });

    } catch (error) {
      alert(
        error.response?.data?.message || "Registration Failed"
      );
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join SecureAuth"
    >

      <form onSubmit={handleSubmit}>

        <Input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <Input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />

        <Input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-3 mt-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="user">Register as User</option>
          <option value="admin">Register as Admin</option>
        </select>

        {form.role === "admin" && (
          <Input
            name="adminCode"
            placeholder="Admin Invite Code"
            value={form.adminCode}
            onChange={handleChange}
          />
        )}

        <Button type="submit">
          Register
        </Button>

      </form>

      <p className="text-center text-gray-400 mt-6">

        Already have an account?

        <Link
          className="text-blue-400 ml-2"
          to="/login"
        >
          Login
        </Link>

      </p>

    </AuthLayout>
  );
}

export default Register;