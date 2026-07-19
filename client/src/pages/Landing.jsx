import { ShieldCheck, Smartphone, Fingerprint, ArrowRight, ChevronRight, Sparkles, Zap, Lock, Globe } from "lucide-react";
import { Link } from "react-router-dom";

function Landing() {
  const features = [
    {
      icon: Fingerprint,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-500/10",
      title: "Passkeys",
      description: "Sign in using Face ID, fingerprint or Windows Hello — no password required.",
      borderColor: "border-blue-500/20",
      gradient: "from-blue-500/5 to-transparent"
    },
    {
      icon: ShieldCheck,
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-500/10",
      title: "Trusted Devices",
      description: "Access is granted only from devices your users have already verified.",
      borderColor: "border-emerald-500/20",
      gradient: "from-emerald-500/5 to-transparent"
    },
    {
      icon: Smartphone,
      iconColor: "text-purple-400",
      iconBg: "bg-purple-500/10",
      title: "QR Login",
      description: "Scan to authenticate instantly from any other trusted device.",
      borderColor: "border-purple-500/20",
      gradient: "from-purple-500/5 to-transparent"
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white font-sans antialiased overflow-x-hidden">
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/3 rounded-full blur-3xl" />
      </div>

      {/* NAVBAR - Clean */}
      <nav className="relative max-w-7xl mx-auto px-6 lg:px-16 h-20 flex items-center justify-between border-b border-white/5 z-50">
        {/* Brand - White + Different Color */}
        <Link to="/" className="flex items-center gap-2.5 group no-underline">
          <div className="relative w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/25 transition-transform group-hover:scale-105">
            <ShieldCheck size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            <span className="text-white">Secure</span>
            <span className="text-blue-400">Auth</span>
          </span>
        </Link>

        {/* Navigation Links - No underline */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-slate-400 hover:text-white text-sm font-medium transition-colors duration-200 no-underline">
            Features
          </a>
          <a href="#security" className="text-slate-400 hover:text-white text-sm font-medium transition-colors duration-200 no-underline">
            Security
          </a>
          <a href="#about" className="text-slate-400 hover:text-white text-sm font-medium transition-colors duration-200 no-underline">
            About
          </a>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Link 
            to="/login" 
            className="text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-white/5 no-underline"
          >
            Sign In
          </Link>
          <Link 
            to="/Register" 
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25 no-underline"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-16 pt-12 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 text-xs font-semibold px-4 py-2 rounded-full border border-blue-500/20">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              NEW: Biometric Passkey Support
            </span>

            {/* Heading */}
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight">
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Secure and Passwordless
              </span>
              <br />
              <span className="text-white">
                Authentication
              </span>
              <br />
              <span className="text-2xl sm:text-3xl lg:text-4xl text-slate-400 font-medium block mt-2">
                For Your Entire Network
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-lg leading-relaxed">
              SecureAuth replaces passwords and OTPs with modern passkeys, trusted devices, and intelligent risk analysis for seamless and secure user access.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex items-center gap-4 flex-wrap">
              <Link 
                to="/Register" 
                className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25"
              >
                Get Started Free
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/login" 
                className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium px-6 py-3 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-200"
              >
                View Demo
                <Sparkles className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 flex items-center gap-6 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>256-bit Encryption</span>
              </div>
              <div className="w-px h-4 bg-white/5" />
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-400" />
                <span>Global Infrastructure</span>
              </div>
            </div>
          </div>

          {/* RIGHT - Phone Mockup */}
          <div className="flex justify-center lg:justify-end animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="relative w-[280px] h-[540px] bg-[#111214] rounded-[44px] p-3 border border-white/10 shadow-2xl shadow-blue-500/5">
              {/* Notch */}
              <div className="w-28 h-5 bg-black rounded-full mx-auto mt-1" />
              
              {/* Screen */}
              <div className="mt-3 w-full h-[calc(100%-3rem)] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[34px] p-6 flex flex-col items-center justify-center gap-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
                
                {/* Face ID */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-20 h-20 relative flex items-center justify-center">
                    <div className="absolute inset-0 border-2 border-dashed border-blue-400 rounded-2xl opacity-60" />
                    <div className="w-12 h-12 border-2 border-blue-400 rounded-xl flex items-center justify-center">
                      <div className="w-6 h-4 border-t-2 border-x-2 border-blue-400 rounded-t-sm" />
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-blue-500 tracking-wider">Face ID</span>
                </div>

                {/* Fingerprint */}
                <div className="w-16 h-16 bg-white rounded-full border border-slate-200 shadow-md flex items-center justify-center text-blue-500 transition-transform hover:scale-105 cursor-pointer">
                  <Fingerprint size={32} />
                </div>

                {/* Windows Hello */}
                <div className="bg-white/80 border border-slate-200 rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm text-[11px] font-medium text-slate-700">
                  <span className="flex gap-0.5">
                    <span className="w-1.5 h-1.5 bg-[#f25022] rounded-sm" />
                    <span className="w-1.5 h-1.5 bg-[#7fba00] rounded-sm" />
                    <span className="w-1.5 h-1.5 bg-[#00a4ef] rounded-sm" />
                    <span className="w-1.5 h-1.5 bg-[#ffb900] rounded-sm" />
                  </span>
                  Windows Hello
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION - Moved Down */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-16 pb-24" id="features">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-3xl font-bold text-white">Why Choose SecureAuth</h2>
          <p className="text-slate-400 mt-2 text-sm">Modern authentication for modern applications</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative bg-[#111214] border ${feature.borderColor} rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/5 animate-in fade-in slide-in-from-bottom-4`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />
                
                <div className="relative">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl ${feature.iconBg} ${feature.iconColor} transition-transform group-hover:scale-110`}>
                    <Icon size={24} />
                  </div>
                  
                  <h3 className="text-xl font-bold mt-5 text-white">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-400 mt-2 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Bottom Border Glow */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* STATS SECTION - Additional Content */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-16 pb-24">
        <div className="bg-[#111214] border border-white/5 rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-white">99.9%</div>
              <div className="text-sm text-slate-500 mt-1">Uptime</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">10M+</div>
              <div className="text-sm text-slate-500 mt-1">Authentications</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-sm text-slate-500 mt-1">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">4.9★</div>
              <div className="text-sm text-slate-500 mt-1">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-white/5 bg-[#0a0b0f] px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} SecureAuth. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-slate-300 transition-colors no-underline">Privacy</a>
              <a href="#" className="hover:text-slate-300 transition-colors no-underline">Terms</a>
              <a href="#" className="hover:text-slate-300 transition-colors no-underline">Support</a>
            </div>
          </div>
          <span className="text-slate-600">v2.0.1</span>
        </div>
      </footer>
    </div>
  );
}

export default Landing;