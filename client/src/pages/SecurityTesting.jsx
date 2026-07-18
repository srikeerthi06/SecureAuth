import FingerprintJS from "@fingerprintjs/fingerprintjs";
import { useEffect, useState } from "react";
import axios from "axios";

export default function SecurityTesting() {
  const [form, setForm] = useState({
    browser: "",
    platform: "",
    timezone: "",
    fingerprint: "",
    location: {
      latitude: 0,
      longitude: 0,
    },
    action: "CHANGE_PASSWORD",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDevice = async () => {
      const fp = await FingerprintJS.load();
      const fpResult = await fp.get();

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setForm((prev) => ({
            ...prev,
            browser: navigator.userAgent,
            platform: navigator.platform,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            fingerprint: fpResult.visitorId,
            location: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
          }));
        },
        () => {
          setForm((prev) => ({
            ...prev,
            browser: navigator.userAgent,
            platform: navigator.platform,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            fingerprint: fpResult.visitorId,
          }));
        }
      );
    };

    loadDevice();
  }, []);

  const calculateRisk = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.post(
        "http://localhost:5000/api/security/change-password/initiate",
        form,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/30">
          <h1 className="text-4xl font-bold text-white">Risk Analyzer Demo</h1>
          <p className="mt-3 text-slate-400">
            This demo shows how SecureAuth assesses device and environment risk before a sensitive action.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <h3 className="text-sm uppercase tracking-[0.2em] text-sky-300">Device</h3>
              <p className="mt-3 text-slate-200">{form.browser || "Loading..."}</p>
              <p className="mt-1 text-slate-500">{form.platform}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <h3 className="text-sm uppercase tracking-[0.2em] text-sky-300">Fingerprint</h3>
              <p className="mt-3 break-all text-slate-200">{form.fingerprint || "Loading..."}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <h3 className="text-sm uppercase tracking-[0.2em] text-sky-300">Timezone</h3>
              <p className="mt-3 text-slate-200">{form.timezone || "Loading..."}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <h3 className="text-sm uppercase tracking-[0.2em] text-sky-300">Location</h3>
              <p className="mt-3 text-slate-200">
                {form.location.latitude ? `${form.location.latitude.toFixed(3)}, ${form.location.longitude.toFixed(3)}` : "Not available"}
              </p>
            </div>
          </div>

          <button
            className="mt-8 inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-50"
            onClick={calculateRisk}
            disabled={loading}
          >
            {loading ? "Analyzing risk…" : "Run Risk Analysis"}
          </button>

          {error && (
            <div className="mt-5 rounded-3xl border border-rose-600 bg-rose-950/30 p-4 text-rose-200">
              {error}
            </div>
          )}
        </div>

        {result && (
          <div className="space-y-5">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/30">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-white">Result</h2>
                  <p className="mt-2 text-slate-400">Adaptive authentication recommendation based on the current session.</p>
                </div>
                <span className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  result.risk.level === "LOW"
                    ? "bg-emerald-600 text-emerald-100"
                    : result.risk.level === "MEDIUM"
                    ? "bg-amber-500 text-amber-950"
                    : "bg-rose-600 text-rose-100"
                }`}>
                  {result.risk.level}
                </span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="text-sm uppercase tracking-[0.2em] text-sky-300">Risk Score</h3>
                  <p className="mt-3 text-3xl font-semibold text-white">{result.risk.score}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="text-sm uppercase tracking-[0.2em] text-sky-300">Next step</h3>
                  <p className="mt-3 text-slate-200">{Array.isArray(result.nextStep) ? result.nextStep.join(", ") : result.nextStep}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="text-sm uppercase tracking-[0.2em] text-sky-300">Action</h3>
                  <p className="mt-3 text-slate-200">{form.action}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/30">
              <h3 className="text-xl font-semibold text-white">Risk Details</h3>
              <ul className="mt-4 space-y-3 text-slate-300">
                {result.risk.reasons.map((reason, index) => (
                  <li key={index} className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}