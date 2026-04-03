import React from 'react';

const TechnoKidsHero = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a1128] font-sans text-white selection:bg-blue-500/30">
      {/* Background Gradient Orbs */}
      <div className="absolute top-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-5%] h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[100px]" />

      <div className="relative z-10 flex min-h-screen flex-col justify-between px-8 py-12 md:px-16 lg:px-24">
        
        {/* Top Header Section */}
        <header>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 opacity-80">
            Saylani Mass IT Training Program (SMIT) · Karachi, Pakistan
          </p>
          
          <div className="mt-8">
            <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-wider text-blue-300">
              Phase 1 Curriculum Document
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-2xl">
          <h1 className="mt-6 text-6xl font-bold tracking-tight md:text-7xl">
            Techno Kids
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
              AI & Robotics
            </span>
          </h1>
          
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-gray-400 md:text-base">
            A play-based, project-first robotics program designed to hook curious 
            minds, build real skills with mBlock and Arduino, and discover 
            Pakistan's next generation of robotics engineers.
          </p>

          {/* Stats / Key Info */}
          <div className="mt-12 flex flex-wrap gap-x-12 gap-y-8">
            <StatItem label="Weeks" value="12" />
            <StatItem label="Classes" value="36" />
            <StatItem label="Total Hours" value="72" />
            <StatItem label="Build Projects" value="12+" />
            <StatItem label="Python in Phase 1" value="0" />
          </div>
        </main>

        {/* Footer Section */}
        <footer className="flex flex-col justify-between gap-4 pt-12 text-[10px] text-gray-500 sm:flex-row sm:items-end">
          <div>
            <p className="font-bold text-gray-200">Syed Shah Meer Ali</p>
            <p className="mt-1 uppercase tracking-wider">Curriculum Design · SMIT Robotics Program</p>
          </div>
          <div className="text-right uppercase tracking-wider">
            <p>Saylani Mass IT Training Program</p>
            <p>Karachi, Pakistan — March 2026</p>
            <p className="mt-1 opacity-60 italic text-[9px]">Confidential — For SMIT Internal Use Only</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

const StatItem = ({ label, value }) => (
  <div className="relative">
    <div className="text-3xl font-bold tracking-tighter md:text-4xl">{value}</div>
    <div className="mt-1 text-[9px] uppercase tracking-[0.15em] text-gray-500">
      {label}
    </div>
    {/* Subtle divider line like in the image */}
    <div className="absolute -left-6 top-1/4 h-1/2 w-[1px] bg-gray-800" />
  </div>
);

export default TechnoKidsHero;