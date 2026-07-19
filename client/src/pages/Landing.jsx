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















import { ShieldCheck, Smartphone, Fingerprint } from "lucide-react";

function Landing() {
  const features = [
    {
      icon: Fingerprint,
      iconColor: "text-blue-400",
      iconBg: "bg-[#111a2e]",
      title: "Passkeys",
      description: "Sign in using Face ID, fingerprint or Windows Hello — no password required.",
      borderColor: "border-[#1d2d47]",
    },
    {
      icon: ShieldCheck,
      iconColor: "text-emerald-400",
      iconBg: "bg-[#0f2425]",
      title: "Trusted Devices",
      description: "Access is granted only from devices your users have already verified.",
      borderColor: "border-[#173a3a]",
    },
    {
      icon: Smartphone,
      iconColor: "text-purple-400",
      iconBg: "bg-[#1f1635]",
      title: "QR Login",
      description: "Scan to authenticate instantly from any other trusted device.",
      borderColor: "border-[#2c1d4d]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#111622] text-slate-300 font-sans antialiased overflow-x-hidden selection:bg-blue-500/30">
      
      {/* INTEGRATED NAVBAR */}
      <nav className="max-w-7xl mx-auto px-6 lg:px-16 h-20 flex items-center justify-between border-b border-slate-900/40 relative z-50">
        {/* Brand Logo Group */}
        <div className="flex items-center gap-2.5 cursor-pointer">
          <div className="relative w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <ShieldCheck size={18} className="absolute" />
            <span className="text-[10px] opacity-20 font-sans">SA</span>
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            Secure<span className="text-slate-200 font-medium">Auth</span>
          </span>
        </div>

        {/* Center Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#platform" className="hover:text-white transition-colors">Platform</a>
          <a href="#security" className="hover:text-white transition-colors">Security</a>
          <a href="#developers" className="hover:text-white transition-colors">Developers</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>

        {/* Right Action Callouts (Auth Flow) */}
        <div className="flex items-center gap-6">
          <a 
            href="/login" 
            className="text-slate-300 hover:text-white text-sm font-medium transition-colors"
          >
            Login
          </a>
          <button 
            className="bg-[#2b64d9] hover:bg-[#3b79f6] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-blue-500/10 transition-all duration-200 hover:scale-[1.02]"
          >
            <a href="/Register" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Get Started</a>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 lg:px-16 pt-16 md:pt-24 pb-20">
        
        {/* HERO SECTION GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pb-20 relative">
          
          {/* Subtle Ambient Backdrop Glow */}
          <div className="pointer-events-none absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[130px] rounded-full z-0" />

          {/* LEFT CONTENT COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Pill Badge */}
            <span className="inline-flex items-center gap-2 bg-[#1b2336]/60 text-[#5fa2f0] text-xs font-semibold px-4 py-2 rounded-full border border-blue-900/30 backdrop-blur-md tracking-wide shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              NEW: Biometric Passkey Support
            </span>

            {/* Exact Heading Structure from the Image */}
            <h1 className="mt-8 text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.15] tracking-tight text-white">
              <span className="bg-gradient-to-r from-[#4d86f7] via-[#858eff] to-[#c28eff] bg-clip-text text-transparent">
                Secure and Passwordless
              </span>
              <br />
              <span className="bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
                Authentication
              </span>
              <br />
              <span className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-100 block mt-1 tracking-tight">
                For Your Entire Network
              </span>
            </h1>

            {/* High Clarity Copywriting paragraph */}
            <p className="mt-6 text-base sm:text-[17px] text-slate-400 max-w-xl leading-relaxed font-light">
              SecureAuth replaces passwords and OTPs with modern passkeys, trusted devices, and intelligent risk analysis for seamless and secure user access.
            </p>
          </div>

          {/* RIGHT VISUAL DEVICE & DIAGRAM COLUMN */}
          <div className="lg:col-span-5 flex items-center justify-center relative w-full pt-10 lg:pt-0 z-10">
            
            {/* Left Phone Glow Arc */}
            <div className="absolute -left-6 top-1/3 w-24 h-48 bg-blue-400/20 blur-[40px] rounded-full mix-blend-screen pointer-events-none" />

            {/* PREMIUM DIGITAL DEVICE MOCKUP */}
            <div className="relative w-[270px] h-[530px] bg-[#0c1017] rounded-[44px] p-3 border-[3.5px] border-[#384661] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7),0_0_50px_rgba(59,130,246,0.15)] flex flex-col items-center justify-between">
              
              {/* Dynamic Island Camera Notch */}
              <div className="w-28 h-5 bg-black rounded-full mt-1 z-30 shadow-inner" />
              
              {/* Device Screen Workspace */}
              <div className="flex-1 w-full bg-[#e6effc] rounded-[34px] mt-3.5 p-6 flex flex-col items-center justify-center gap-10 relative overflow-hidden text-[#111622]">
                
                {/* Subtle light overlay inside the display screen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent pointer-events-none" />
                
                {/* Face ID Framework Node */}
                <div className="flex flex-col items-center gap-2 mt-4">
                  <div className="w-20 h-20 relative flex items-center justify-center">
                    {/* Blue dashed target brackets */}
                    <div className="absolute inset-0 border-[2.5px] border-dashed border-[#3b79f6] rounded-2xl opacity-80" />
                    <div className="w-12 h-12 border-2 border-[#3b79f6] rounded-xl flex items-center justify-center">
                      <div className="w-6 h-4 border-t-2 border-x-2 border-[#3b79f6] rounded-t-sm mt-1" />
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#3b79f6]/90 tracking-wider mt-1">Face ID</span>
                </div>

                {/* Concentric Fingerprint Ring Stack */}
                <div className="w-16 h-16 bg-white/90 rounded-full border border-slate-200 shadow-md flex items-center justify-center text-[#2b64d9] transition-transform hover:scale-105 cursor-pointer">
                  <Fingerprint size={32} strokeWidth={1.5} />
                </div>

                {/* Windows Hello Pill */}
                <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm text-[12px] font-medium text-slate-700">
                  <span className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
                    <span className="bg-[#f25022] w-1.5 h-1.5 rounded-sm" />
                    <span className="bg-[#7fba00] w-1.5 h-1.5 rounded-sm" />
                    <span className="bg-[#00a4ef] w-1.5 h-1.5 rounded-sm" />
                    <span className="bg-[#ffb900] w-1.5 h-1.5 rounded-sm" />
                  </span>
                  Windows Hello
                </div>
              </div>
            </div>

            {/* DOTTED NETWORK DIAGRAM NODES */}
            <div className="absolute left-[82%] top-1/3 hidden xl:flex flex-col items-center z-20">
              {/* Cloud Server Capsule */}
              <div className="w-14 h-14 rounded-full bg-[#162030] border border-[#2b3a54] shadow-2xl flex flex-col items-center justify-center text-blue-400 gap-0.5">
                <div className="w-6 h-1.5 bg-blue-500/20 border border-blue-400/40 rounded-sm" />
                <div className="w-6 h-1.5 bg-blue-500/20 border border-blue-400/40 rounded-sm" />
                <div className="w-6 h-1.5 bg-blue-500/20 border border-blue-400/40 rounded-sm" />
              </div>
              
              {/* Vertical link track */}
              <div className="w-0.5 h-12 border-l-2 border-dashed border-slate-600/50 my-2 relative">
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-400 rounded-full" />
              </div>

              {/* Secure Keyhole Padlock Node */}
              <div className="w-10 h-10 rounded-xl bg-[#131b26] border border-slate-700 shadow-xl flex items-center justify-center text-slate-300 relative">
                <span className="border-2 border-slate-400 w-4 h-4 rounded-t-full -top-1.5 absolute" />
                <span className="w-5 h-4 bg-slate-400 rounded-sm relative z-10 flex items-center justify-center">
                  <span className="w-1 h-2 bg-[#131b26] rounded-full" />
                </span>
              </div>

              {/* Dotted return vector back to device bottom */}
              <svg className="w-16 h-16 -ml-16 mt-2 opacity-40 text-slate-500" fill="none" viewBox="0 0 64 64">
                <path d="M64 0 C64 32, 0 32, 0 64" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              </svg>
            </div>

          </div>
        </section>

        {/* THREE COLUMN GRID LAYOUT */}
        <section className="mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, iconColor, iconBg, title, description, borderColor }) => (
              <article
                key={title}
                className={`bg-[#141a26]/90 border ${borderColor} rounded-2xl p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#18202e]`}
              >
                {/* Square base frame for icon display */}
                <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl border border-white/[0.03] shadow-md ${iconBg}`}>
                  <Icon className={iconColor} size={22} />
                </div>
                
                <h3 className="text-xl font-bold mt-6 text-white tracking-wide">
                  {title}
                </h3>
                
                <p className="text-slate-400 mt-3 text-[14px] sm:text-base leading-relaxed font-light">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER ZONE WITH A DESIGN EDGE POINTER */}
      <footer className="relative border-t border-slate-900 bg-[#0c1017] px-6 py-12 text-slate-500 text-xs sm:text-sm tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span>&copy; {new Date().getFullYear()} SecureAuth. All rights reserved.</span>
          <span className="text-slate-800 text-2xl font-serif select-none pointer-events-none pr-4 hidden sm:block">✦</span>
        </div>
      </footer>
    </div>
  );
}

export default Landing;