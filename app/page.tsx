
"use client";

import { useEffect, useState } from "react";

type RequestItem = {
  id: string;
  title: string;
  description: string;
  status: string;
  createdBy: string;
  createdAt: string;
};

export default function Home() {
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load all requests
  async function loadRequests() {
    try {
      const response = await fetch("/api/requests");
      const result = await response.json();

      if (result.success) {
        setRequests(result.data);
      }
    } catch {
      setMessage("Unable to load requests");
    }
  }

  // Load requests when page opens
  useEffect(() => {
    let ignore = false;

    fetch("/api/requests")
      .then((response) => response.json())
      .then((result) => {
        if (!ignore && result.success) {
          setRequests(result.data);
        }
      })
      .catch(() => {
        if (!ignore) {
          setMessage("Unable to load requests");
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  // Update request status
  async function updateStatus(
    id: string,
    status: string,
    role: string
  ) {
    setMessage("");

    try {
      const response = await fetch(`/api/requests/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status, role }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Action failed");
        return;
      }

      setMessage("Request status updated successfully!");
      await loadRequests();
    } catch {
      setMessage("Something went wrong");
    }
  }

  // Create new request
  async function createRequest(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Request creation failed");
        return;
      }

      setMessage("Request created successfully!");
      setTitle("");
      setDescription("");

      await loadRequests();
    } catch {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900 md:p-10">
      <div className="mx-auto max-w-5xl">

        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Prewise Digital
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Request Management Dashboard
          </h1>

          <p className="mt-2 text-slate-600">
            Create and track your requests in one place.
          </p>
        </header>

        {/* Create Request Form */}
        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">
            Create New Request
          </h2>

          <form onSubmit={createRequest} className="space-y-4">

            <div>
              <label className="mb-1 block font-medium">
                Request Title
              </label>

              <input
                required
                minLength={3}
                maxLength={100}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter request title"
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">
                Description
              </label>

              <textarea
                required
                minLength={10}
                maxLength={1000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your request"
                rows={4}
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Request"}
            </button>

          </form>
        </section>

        {/* All Requests */}
        <section className="rounded-xl bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              All Requests
            </h2>

            <button
              onClick={loadRequests}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>

          {message && (
            <p className="mb-4 rounded-lg bg-blue-50 p-3 text-sm font-medium text-blue-700">
              {message}
            </p>
          )}

          <div className="space-y-4">

            {requests.length === 0 ? (
              <p className="text-slate-500">
                No requests found.
              </p>
            ) : (
              requests.map((request) => (

                <article
                  key={request.id}
                  className="rounded-lg border border-slate-200 p-4"
                >

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <h3 className="font-semibold">
                      {request.title}
                    </h3>

                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                      {request.status}
                    </span>

                  </div>

                  <p className="mt-2 text-slate-600">
                    {request.description}
                  </p>

                  <p className="mt-3 text-xs text-slate-400">
                    Created: {new Date(request.createdAt).toLocaleString()}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">

                    {/* Creator: Submit */}
                    {request.status === "Draft" && (
                      <button
                        onClick={() =>
                          updateStatus(request.id, "Submitted", "Creator")
                        }
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                      >
                        Submit
                      </button>
                    )}

                    {/* Creator: Cancel */}
                    {(request.status === "Draft" ||
                      request.status === "Submitted") && (
                      <button
                        onClick={() =>
                          updateStatus(request.id, "Cancelled", "Creator")
                        }
                        className="rounded-lg bg-gray-600 px-4 py-2 text-white hover:bg-gray-700"
                      >
                        Cancel Request
                      </button>
                    )}

                    {/* Reviewer: Approve or Reject */}
                    {request.status === "Submitted" && (
                      <>
                        <button
                          onClick={() =>
                            updateStatus(request.id, "Approved", "Reviewer")
                          }
                          className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(request.id, "Rejected", "Reviewer")
                          }
                          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </>
                    )}

                  </div>

                </article>
              ))
            )}

          </div>
        </section>

      </div>
    </main>
  );
}
