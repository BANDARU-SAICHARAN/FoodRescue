
"use client";

import { useEffect, useState } from "react";

type Donation = {
  id: string;
  foodName: string;
  category: string;
  totalQuantity: number;
  availableQty: number;
  address: string;
};

type FoodRequest = {
  id: string;
  quantity: number;
  status: string;
  createdAt: string;
  donation: {
    foodName: string;
    address: string;
  };
  ngo: {
    name: string;
  };
};

export default function DonorPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [requests, setRequests] = useState<FoodRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [requestLoading, setRequestLoading] = useState("");
  const [form, setForm] = useState({
    foodName: "",
    category: "COOKED_MEALS",
    totalQuantity: "",
    pickupDeadline: "",
    address: "",
  });

  async function loadData() {
    try {
      const [donationRes, requestRes] = await Promise.all([
        fetch("/api/donations"),
        fetch("/api/donor-requests"),
      ]);

      const donationData = await donationRes.json();
      const requestData = await requestRes.json();

      if (!donationRes.ok) {
        throw new Error(donationData.message || "Failed to load donations");
      }

      if (!requestRes.ok) {
        throw new Error(requestData.message || "Failed to load requests");
      }

      setDonations(donationData);
      setRequests(requestData);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to load dashboard");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addDonation(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          totalQuantity: Number(form.totalQuantity),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to add donation");
      }

      alert("Food donation added successfully!");

      setForm({
        foodName: "",
        category: "COOKED_MEALS",
        totalQuantity: "",
        pickupDeadline: "",
        address: "",
      });

      await loadData();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function updateRequest(requestId: string, action: string) {
    const confirmation = window.confirm(
      `Are you sure you want to ${action.toLowerCase()} this request?`
    );

    if (!confirmation) return;

    setRequestLoading(requestId);

    try {
      const res = await fetch("/api/donor-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId, action }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update request");
      }

      alert(data.message);
      await loadData();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setRequestLoading("");
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">
        FoodRescue AI - Donor Dashboard
      </h1>

      <p className="text-gray-500 mb-8">
        Manage your surplus food donations.
      </p>

      <form
        onSubmit={addDonation}
        className="border rounded-lg p-5 mb-8 space-y-4"
      >
        <h2 className="text-xl font-semibold">Add Food Donation</h2>

        <input
          className="border p-2 w-full rounded"
          placeholder="Food name"
          value={form.foodName}
          onChange={(e) =>
            setForm({ ...form, foodName: e.target.value })
          }
          required
        />

        <select
          className="border p-2 w-full rounded"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        >
          <option value="COOKED_MEALS">Cooked Meals</option>
          <option value="VEGETABLES">Vegetables</option>
          <option value="FRUITS">Fruits</option>
          <option value="BAKERY">Bakery</option>
          <option value="PACKAGED">Packaged</option>
          <option value="OTHER">Other</option>
        </select>

        <input
          type="number"
          min="1"
          className="border p-2 w-full rounded"
          placeholder="Quantity"
          value={form.totalQuantity}
          onChange={(e) =>
            setForm({ ...form, totalQuantity: e.target.value })
          }
          required
        />

        <input
          type="datetime-local"
          className="border p-2 w-full rounded"
          value={form.pickupDeadline}
          onChange={(e) =>
            setForm({ ...form, pickupDeadline: e.target.value })
          }
          required
        />

        <input
          className="border p-2 w-full rounded"
          placeholder="Food pickup address"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-5 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Donation"}
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-4">
        My Food Donations
      </h2>

      <div className="overflow-x-auto mb-12">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100 text-black">
              <th className="border p-3">Food</th>
              <th className="border p-3">Category</th>
              <th className="border p-3">Available Quantity</th>
              <th className="border p-3">Address</th>
            </tr>
          </thead>

          <tbody>
            {donations.map((item) => (
              <tr key={item.id}>
                <td className="border p-3">{item.foodName}</td>
                <td className="border p-3">{item.category}</td>
                <td className="border p-3">{item.availableQty}</td>
                <td className="border p-3">{item.address}</td>
              </tr>
            ))}

            {donations.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-5">
                  No donations available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-semibold mb-4">
        Incoming NGO Requests
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100 text-black">
              <th className="border p-3">Food</th>
              <th className="border p-3">NGO</th>
              <th className="border p-3">Quantity</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((item) => (
              <tr key={item.id}>
                <td className="border p-3">{item.donation.foodName}</td>
                <td className="border p-3">{item.ngo.name}</td>
                <td className="border p-3">{item.quantity}</td>
                <td className="border p-3">{item.status}</td>
                <td className="border p-3">
                  {item.status === "PENDING" && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => updateRequest(item.id, "APPROVE")}
                        disabled={requestLoading === item.id}
                        className="bg-green-600 text-white px-3 py-2 rounded disabled:opacity-50"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => updateRequest(item.id, "REJECT")}
                        disabled={requestLoading === item.id}
                        className="bg-red-600 text-white px-3 py-2 rounded disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  )}

                  {item.status === "APPROVED" && (
                    <button
                      onClick={() => updateRequest(item.id, "COMPLETE")}
                      disabled={requestLoading === item.id}
                      className="bg-blue-600 text-white px-3 py-2 rounded disabled:opacity-50"
                    >
                      Mark Completed
                    </button>
                  )}

                  {item.status === "REJECTED" && "Rejected"}

                  {item.status === "COMPLETED" && "Completed"}
                </td>
              </tr>
            ))}

            {requests.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-5">
                  No incoming requests yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
