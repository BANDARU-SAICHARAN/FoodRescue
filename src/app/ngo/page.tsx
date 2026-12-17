
"use client";

import { useEffect, useState } from "react";

type Donation = {
  id: string;
  foodName: string;
  description?: string | null;
  category: string;
  totalQuantity: number;
  availableQty: number;
  pickupDeadline: string;
  address: string;
  status: string;
  donor?: {
    name: string;
  };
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
};

export default function NgoDashboard() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [requests, setRequests] = useState<FoodRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDonation, setSelectedDonation] = useState("");
  const [quantity, setQuantity] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    try {
      setError("");

      const [donationResponse, requestResponse] = await Promise.all([
        fetch("/api/donations"),
        fetch("/api/requests"),
      ]);

      const donationData = await donationResponse.json();
      const requestData = await requestResponse.json();

      if (!donationResponse.ok) {
        throw new Error(donationData.message || "Failed to load donations");
      }

      if (!requestResponse.ok) {
        throw new Error(requestData.message || "Failed to load requests");
      }

      setDonations(donationData);
      setRequests(requestData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const availableDonations = donations.filter(
    (item) => item.status === "AVAILABLE" && item.availableQty > 0
  );

  async function submitRequest(donationId: string) {
    const requestedQuantity = Number(quantity);

    if (!Number.isInteger(requestedQuantity) || requestedQuantity <= 0) {
      alert("Please enter a valid quantity");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          donationId,
          quantity: requestedQuantity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Request failed");
      }

      alert("Food request submitted successfully!");

      setSelectedDonation("");
      setQuantity("");

      await loadData();
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong"
      );
      await loadData();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080d0b] text-white p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold">NGO Dashboard</h1>

        <p className="text-gray-400 mt-2">
          Find and rescue available food donations.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#14221a] border border-[#294536] rounded-xl p-5">
            <p className="text-gray-400">Total Donations</p>
            <h2 className="text-3xl font-bold mt-2">
              {donations.length}
            </h2>
          </div>

          <div className="bg-[#14221a] border border-[#294536] rounded-xl p-5">
            <p className="text-gray-400">Available Donations</p>
            <h2 className="text-3xl font-bold mt-2">
              {availableDonations.length}
            </h2>
          </div>

          <div className="bg-[#14221a] border border-[#294536] rounded-xl p-5">
            <p className="text-gray-400">My Food Requests</p>
            <h2 className="text-3xl font-bold mt-2">
              {requests.length}
            </h2>
          </div>
        </div>

        <h2 className="text-xl font-semibold mt-10 mb-5">
          Available Food Donations
        </h2>

        {loading && (
          <p className="text-gray-400">Loading donations...</p>
        )}

        {error && <p className="text-red-400">{error}</p>}

        {!loading && !error && availableDonations.length === 0 && (
          <p className="text-gray-400">
            No food donations are currently available.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {availableDonations.map((donation) => (
            <div
              key={donation.id}
              className="bg-[#14221a] border border-[#294536] rounded-xl p-6"
            >
              <div className="flex justify-between items-start gap-3">
                <h3 className="text-xl font-semibold">
                  {donation.foodName}
                </h3>

                <span className="text-xs bg-emerald-900 text-emerald-300 px-3 py-1 rounded-full">
                  Available
                </span>
              </div>

              <p className="text-gray-400 text-sm mt-2">
                {donation.description || donation.category}
              </p>

              <div className="mt-5 space-y-2 text-sm text-gray-300">
                <p>Quantity: {donation.availableQty}</p>
                <p>Category: {donation.category}</p>
                <p>Location: {donation.address}</p>
                <p>
                  Pickup deadline:{" "}
                  {new Date(donation.pickupDeadline).toLocaleString()}
                </p>
                <p>Donor: {donation.donor?.name || "Food donor"}</p>
              </div>

              {selectedDonation === donation.id ? (
                <div className="mt-5 space-y-3">
                  <label className="block text-sm text-gray-300">
                    Enter required quantity
                  </label>

                  <input
                    type="number"
                    min="1"
                    max={donation.availableQty}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Enter quantity"
                    className="w-full rounded-lg border border-gray-500 bg-[#080d0b] p-3 text-white"
                  />

                  <div className="flex gap-3">
                    <button
                      onClick={() => submitRequest(donation.id)}
                      disabled={submitting}
                      className="flex-1 bg-emerald-600 text-white py-3 rounded-lg disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Submit Request"}
                    </button>

                    <button
                      onClick={() => {
                        setSelectedDonation("");
                        setQuantity("");
                      }}
                      disabled={submitting}
                      className="px-4 py-3 rounded-lg border border-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setSelectedDonation(donation.id)}
                  className="w-full mt-5 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg"
                >
                  Request Food
                </button>
              )}
            </div>
          ))}
        </div>

        <h2 className="text-xl font-semibold mt-12 mb-5">
          My Food Requests
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-600">
            <thead>
              <tr className="bg-gray-100 text-black">
                <th className="border p-3">Food</th>
                <th className="border p-3">Quantity</th>
                <th className="border p-3">Address</th>
                <th className="border p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((item) => (
                <tr key={item.id}>
                  <td className="border border-gray-600 p-3">
                    {item.donation.foodName}
                  </td>
                  <td className="border border-gray-600 p-3">
                    {item.quantity}
                  </td>
                  <td className="border border-gray-600 p-3">
                    {item.donation.address}
                  </td>
                  <td className="border border-gray-600 p-3">
                    {item.status}
                  </td>
                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center p-5">
                    No food requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
