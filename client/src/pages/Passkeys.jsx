import { useEffect, useState } from "react";
import { listPasskeys } from "../services/passkeyService";

function Passkeys() {
  const [passkeys, setPasskeys] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPasskeys = async () => {
      try {
        const { data } = await listPasskeys();
        setPasskeys(data.passkeys || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load passkeys.");
      }
    };

    fetchPasskeys();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold">Passkeys</h1>
            <p className="mt-2 text-slate-400">Your registered passkey devices and credential history.</p>
          </div>
          <a
            href="/passkey/setup"
            className="inline-flex items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
          >
            Register New Passkey
          </a>
        </div>

        {error ? (
          <div className="rounded-3xl border border-rose-600 bg-rose-950/30 p-6 text-rose-300">{error}</div>
        ) : passkeys.length === 0 ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-slate-400">No passkeys registered yet.</div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {passkeys.map((item, index) => (
              <div key={index} className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/20">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-white">Device {index + 1}</h2>
                    <p className="text-slate-400">{item.deviceType || "Unknown device"}</p>
                  </div>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-sky-300">
                    {item.backedUp ? "Backed up" : "Local only"}
                  </span>
                </div>

                <div className="mt-5 space-y-3 text-slate-300">
                  <p>
                    <span className="text-slate-400">Credential ID:</span> {item.id}
                  </p>
                  <p>
                    <span className="text-slate-400">Transports:</span> {item.transports.join(", ") || "—"}
                  </p>
                  <p>
                    <span className="text-slate-400">Counter:</span> {item.counter}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Passkeys;