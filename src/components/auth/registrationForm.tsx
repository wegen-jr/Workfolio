
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { registerUser } from "@/services/auth.service";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("password must be at least 8 characters");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("password miss match.");
      setLoading(false);
      return;
    }

    try {
      const response = await registerUser(name, email, password);

      if (response.success) {
        setSuccess("Account created successfully! You can now sign in.");

        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        router.push("/login");
        router.refresh();
      } else {
        setError(
          response.error ||
            "An error occurred during registration. Please try again."
        );
      }
    } catch {
      setError("An error occurred during registration. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;

    if (id === "name") {
      setName(value);
    } else if (id === "email") {
      setEmail(value);
    } else if (id === "password") {
      setPassword(value);
    } else if (id === "confirmPassword") {
      setConfirmPassword(value);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Image
          src="/images/logo.png"
          alt="Workfolio"
          width={160}
          height={50}
          className="h-auto w-40 object-contain"
        />
      </div>

      <div>
        <h2 className="text-2xl font-semibold">Create your account</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Start building your professional portfolio.
        </p>
      </div>

      {success && (
        <p className="rounded-md border border-green-800 bg-green-950/30 p-3 text-sm text-green-400">
          {success}
        </p>
      )}

      {error && (
        <p className="rounded-md border border-red-800 bg-red-950/30 p-3 text-sm text-red-400">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <input
            id="name"
            type="text"
            onChange={handleChange}
            value={name}
            placeholder="Your full name"
            className="mt-2 w-full rounded-md border border-zinc-700 bg-[#111114] p-3"
          />
        </div>

        {/* Email */}
        <div>
          <input
            id="email"
            type="email"
            onChange={handleChange}
            value={email}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-md border border-zinc-700 bg-[#111114] p-3"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            onChange={handleChange}
            value={password}
            placeholder="Create a password"
            className="mt-2 w-full rounded-md border border-zinc-700 bg-[#111114] p-3 pr-12"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c5 0 9 7 9 7a13.16 13.16 0 0 1-4 4.5" />
                <path d="M6.61 6.61C3.5 8.5 2 12 2 12s4 7 10 7a9.8 9.8 0 0 0 4.13-.87" />
                <path d="m2 2 20 20" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            onChange={handleChange}
            value={confirmPassword}
            placeholder="Confirm password"
            className="mt-2 w-full rounded-md border border-zinc-700 bg-[#111114] p-3 pr-12"
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            aria-label={
              showConfirmPassword ? "Hide password" : "Show password"
            }
          >
            {showConfirmPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c5 0 9 7 9 7a13.16 13.16 0 0 1-4 4.5" />
                <path d="M6.61 6.61C3.5 8.5 2 12 2 12s4 7 10 7a9.8 9.8 0 0 0 4.13-.87" />
                <path d="m2 2 20 20" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-blue-600 p-3 font-medium hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-blue-500 hover:text-blue-400"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
