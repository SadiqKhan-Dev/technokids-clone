import React from 'react';

const TechnoKidsHero = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 font-sans text-white selection:bg-cyan-500/30">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
        
        {/* Floating Orbs */}
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-purple-500/20 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 rounded-full bg-blue-500/15 blur-[90px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Floating Icons */}
        <div className="absolute top-32 right-1/4 text-6xl opacity-10 animate-bounce" style={{ animationDuration: '3s' }}>🤖</div>
        <div className="absolute bottom-40 left-20 text-5xl opacity-10 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }}>⚡</div>
        <div className="absolute top-1/3 right-20 text-4xl opacity-10 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>🧠</div>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col px-6 py-10 md:px-12 lg:px-20">

        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 text-2xl shadow-lg shadow-cyan-500/30">
              🚀
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">TechnoKids</h3>
              <p className="text-[10px] uppercase tracking-[0.15em] text-gray-400">AI & Robotics Academy</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-xs">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
              📍 Saylani Mass IT Training · Karachi
            </span>
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-300 backdrop-blur-sm">
              🎓 Phase 1 Curriculum 2026
            </span>
          </div>
        </header>

        {/* Main Hero Content */}
        <main className="mt-20 flex flex-1 flex-col justify-center">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Interactive Learning Book for Future AI Engineers
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl lg:text-8xl">
              Build Your
              <span className="relative mx-3 inline-block">
                <span className="relative z-10 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  First Robot
                </span>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl"></div>
              </span>
              <br />
              <span className="mt-2 block text-4xl md:text-6xl lg:text-7xl">
                Before You Turn 12
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
              A revolutionary hands-on curriculum where kids ages 7-14 build real robots, 
              learn AI fundamentals, and create smart systems — no screens, just hardware, 
              code, and endless creativity.
            </p>

            {/* Feature Pills */}
            <div className="mt-10 flex flex-wrap gap-3">
              {['🔧 70% Hands-on Building', '🧩 Block Programming', '⚡ Arduino & Sensors', '🤖 Real Robot Projects', '🎯 AI-Powered Thinking'].map((feature, i) => (
                <span key={i} className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium backdrop-blur-sm transition-all hover:border-cyan-500/30 hover:bg-cyan-500/10">
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-5">
            <StatCard label="Weeks" value="12" icon="📅" />
            <StatCard label="Classes" value="36" icon="🎓" />
            <StatCard label="Hours" value="72" icon="⏱️" />
            <StatCard label="Projects" value="12+" icon="🛠️" />
            <StatCard label="Python" value="0" icon="🚫" />
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col justify-between gap-6 text-[10px] text-gray-500 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold text-gray-200">Designed by Syed Shah Meer Ali</p>
              <p className="mt-1 uppercase tracking-wider">SMIT Robotics Program · Curriculum Architect</p>
              <div className="mt-3 flex gap-4">
                <span className="rounded bg-white/5 px-3 py-1">🇵🇰 Made in Pakistan</span>
                <span className="rounded bg-white/5 px-3 py-1">🌟 Future-Focused</span>
              </div>
            </div>
            <div className="text-right">
              <p className="uppercase tracking-wider">Saylani Mass IT Training Program</p>
              <p className="mt-1">Karachi, Pakistan — March 2026</p>
              <p className="mt-2 rounded bg-yellow-500/10 px-3 py-1 text-yellow-300">
                ⚡ Confidential — Internal Use Only
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon }) => (
  <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-cyan-500/30 hover:bg-white/10">
    <div className="absolute -right-4 -top-4 text-6xl opacity-5 transition-all group-hover:opacity-10">
      {icon}
    </div>
    <div className="relative z-10">
      <div className="text-3xl font-extrabold tracking-tighter md:text-4xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
        {value}
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.15em] text-gray-400">
        {label}
      </div>
    </div>
  </div>
);

export default TechnoKidsHero;
