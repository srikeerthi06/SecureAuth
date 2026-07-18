import { Link } from "react-router-dom";

export default function SecurityCenter() {
  const cards = [
    {
      title: "Passkeys",
      description: "Manage your registered passkeys and devices.",
      icon: "🗝️",
      path: "/passkeys",
    },
    {
      title: "Login History",
      description: "Review recent authentication events.",
      icon: "📜",
      path: "/login-history",
    },
    {
      title: "Risk Analyzer",
      description: "See how SecureAuth adjusts authentication by risk.",
      icon: "🛡️",
      path: "/security-test",
    },
    {
      title: "Change Password",
      description: "Securely update your account password.",
      icon: "🔑",
      path: "/security/change-password",
    },
    {
      title: "Change Email",
      description: "Change your account email address.",
      icon: "📧",
      path: "/security/change-email",
    },
    {
      title: "Trusted Devices",
      description: "Manage trusted device access.",
      icon: "💻",
      path: "/trusted-devices",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">Security Center</h1>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Access passkeys, login history, risk analysis, and core security settings from one place.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-sky-300 transition hover:bg-slate-800"
          >
            Back to Dashboard
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.title}
              to={card.path}
              className="group block rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/30 transition hover:-translate-y-1 hover:border-sky-500 hover:bg-slate-800"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800 text-3xl">
                {card.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-slate-400">{card.description}</p>

              <div className="mt-6 inline-flex items-center gap-2 text-sky-300 font-semibold">
                <span>Open</span>
                <span className="transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}