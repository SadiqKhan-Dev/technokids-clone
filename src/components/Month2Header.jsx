import React from 'react';

const Month2Header = () => (
  <div className="relative overflow-hidden px-8 md:px-16 lg:px-24 py-16">
    {/* Background Decoration */}
    <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900"></div>
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
    
    {/* Floating Icons */}
    <div className="absolute top-10 right-20 text-6xl opacity-10 animate-pulse">🏎️</div>
    <div className="absolute bottom-10 left-20 text-5xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}>⚡</div>

    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="rounded-3xl bg-white/5 border border-white/10 p-10 md:p-12 text-white shadow-2xl backdrop-blur-sm">
        <div className="flex items-start gap-6 mb-8">
          <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 text-4xl backdrop-blur-sm">
            🏎️
          </div>
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-4">Month 2 — Move & Sense</h2>
            <p className="text-base leading-relaxed opacity-90 max-w-4xl">
              Students add motors and wheels. Their mBlock code now physically moves something across the room.
              The emotional peak of Phase 1. The line follower in Week 8 is the "wow" milestone —
              the moment many students decide they want to become engineers.
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3">
          {["Weeks 5-8", "12 classes · 24 hours", "DC motors + servo", "Ultrasonic & IR sensors", "Robot car chassis", "Line follower"].map((tag, i) => (
            <span 
              key={i} 
              className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold uppercase backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Coming Soon Badge */}
        <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 px-6 py-3">
          <span className="text-2xl">🚀</span>
          <span className="text-sm font-bold uppercase tracking-wider">
            Coming Up: Motors, Sensors & Line Follower Robot
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default Month2Header;
