
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    role: "DONOR",
    organizationName: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      if (form.role === "DONOR") router.push("/donor");
      else if (form.role === "NGO") router.push("/ngo");
      else router.push("/volunteer");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-black placeholder-gray-400 outline-none focus:border-black";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg space-y-5 rounded-lg bg-white p-8 shadow-md text-gray-900"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Complete Your Profile
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Tell us a little about yourself and your organization.
          </p>
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-900">
            Your Name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Enter your name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-900">
            Select Your Role
          </label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="DONOR">Food Donor</option>
            <option value="NGO">NGO</option>
            <option value="VOLUNTEER">Volunteer</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-900">
            Organization Name
          </label>
          <input
            name="organizationName"
            value={form.organizationName}
            onChange={handleChange}
            required
            placeholder="Enter organization name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-900">
            Address
          </label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="Enter your address"
            className={inputClass}
          />
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-black py-3 font-medium text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Complete Registration"}
        </button>
      </form>
    </main>
  );
}
