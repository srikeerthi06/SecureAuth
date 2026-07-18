// import Navbar from "../components/Navbar";
// import { ShieldCheck, Smartphone, Fingerprint } from "lucide-react";

// function Landing() {
//   return (
//     <div className="min-h-screen bg-slate-950 text-white">

//       <Navbar />

//       <section className="flex flex-col items-center justify-center text-center mt-24 px-5">

//         <div className="bg-blue-500/20 text-blue-400 px-5 py-2 rounded-full">
//           Passwordless Authentication Platform
//         </div>

//         <h1 className="text-6xl font-extrabold mt-8 max-w-5xl leading-tight">

//           Secure Authentication

//           <br />

//           Without Passwords

//         </h1>

//         <p className="mt-8 text-xl text-gray-400 max-w-3xl">

//           SecureAuth replaces passwords and OTPs with modern passkeys,
//           trusted devices and intelligent risk analysis.

//         </p>

//         <div className="mt-10 flex gap-5">

//           <button className="bg-blue-600 px-8 py-4 rounded-xl text-lg hover:bg-blue-700">

//             Get Started

//           </button>

//           <button className="border border-gray-600 px-8 py-4 rounded-xl">

//             Learn More

//           </button>

//         </div>

//       </section>

//       <section className="grid md:grid-cols-3 gap-10 px-16 mt-32">

//         <div className="bg-slate-900 rounded-2xl p-8">

//           <Fingerprint className="text-blue-500" size={40}/>

//           <h2 className="text-2xl font-bold mt-5">

//             Passkeys

//           </h2>

//           <p className="text-gray-400 mt-3">

//             Login using Face ID, Fingerprint or Windows Hello.

//           </p>

//         </div>

//         <div className="bg-slate-900 rounded-2xl p-8">

//           <ShieldCheck className="text-green-500" size={40}/>

//           <h2 className="text-2xl font-bold mt-5">

//             Trusted Devices

//           </h2>

//           <p className="text-gray-400 mt-3">

//             Access only from verified devices.

//           </p>

//         </div>

//         <div className="bg-slate-900 rounded-2xl p-8">

//           <Smartphone className="text-purple-500" size={40}/>

//           <h2 className="text-2xl font-bold mt-5">

//             QR Login

//           </h2>

//           <p className="text-gray-400 mt-3">

//             Authenticate from another trusted device.

//           </p>

//         </div>

//       </section>

//     </div>
//   );
// }

// export default Landing;























import Navbar from "../components/Navbar";
import { ShieldCheck, Smartphone, Fingerprint, ArrowRight } from "lucide-react";

function Landing() {
  const features = [
    {
      icon: Fingerprint,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-500/10",
      title: "Passkeys",
      description: "Sign in using Face ID, fingerprint or Windows Hello — no password required.",
    },
    {
      icon: ShieldCheck,
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-500/10",
      title: "Trusted Devices",
      description: "Access is granted only from devices your users have already verified.",
    },
    {
      icon: Smartphone,
      iconColor: "text-purple-400",
      iconBg: "bg-purple-500/10",
      title: "QR Login",
      description: "Scan to authenticate instantly from any other trusted device.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 pt-28 pb-20">
        <span className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-500/20">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          Passwordless Authentication Platform
        </span>

        <h1 className="text-5xl md:text-6xl font-extrabold mt-8 max-w-3xl leading-[1.1] tracking-tight">
          Secure authentication,
          <br />
          without passwords
        </h1>

        <p className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">
          SecureAuth replaces passwords and OTPs with modern passkeys,
          trusted devices, and intelligent risk analysis.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <button className="group flex items-center justify-center gap-2 bg-blue-600 px-7 py-3.5 rounded-xl text-base font-semibold transition-colors hover:bg-blue-500">
            Get Started
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
          <button className="px-7 py-3.5 rounded-xl text-base font-semibold border border-slate-700 text-slate-200 transition-colors hover:bg-slate-900 hover:border-slate-600">
            Learn More
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-28">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, iconColor, iconBg, title, description }) => (
            <div
              key={title}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 transition-colors hover:border-slate-700"
            >
              <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl ${iconBg}`}>
                <Icon className={iconColor} size={24} />
              </div>
              <h2 className="text-xl font-semibold mt-6">{title}</h2>
              <p className="text-slate-400 mt-2.5 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Landing;