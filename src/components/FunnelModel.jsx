import React from 'react';

const FunnelModel = () => {
  return (
    <section className="bg-white px-8 md:px-16 lg:px-24 py-10">
      <div className="rounded-3xl bg-[#1a2b4b] p-10 text-white shadow-xl">
        <h2 className="text-xl font-bold">The Two-Phase Funnel Model</h2>
        <p className="mt-4 text-sm leading-relaxed text-gray-300 max-w-4xl">
          Phase 1 is not just a beginner course — it is a structured talent identification system. 
          All students experience Phase 1. Only motivated, curious students who demonstrate drive 
          and passion are selected for Phase 2. Selection is based entirely on 12 weeks of instructor 
          observation, never on a test or grade.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <div className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium">
            Phase 1 — All students (Ages 7–14)
          </div>
          <span className="text-gray-500">→</span>
          <div className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium">
            12-week observation
          </div>
          <span className="text-gray-500">→</span>
          <div className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium">
            Quality selection
          </div>
          <span className="text-gray-500">→</span>
        </div>
        
        <div className="mt-4 inline-block rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium">
          Phase 2 — Humanoid Robotics (2 Years)
        </div>
      </div>
    </section>
  );
};

export default FunnelModel;