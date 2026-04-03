import React from 'react';

const CurriculumWeek = ({ weekData }) => {
  return (
    <section className="bg-white px-8 md:px-16 lg:px-24 py-10 font-sans">
      {/* Green Header Box */}
      <div className="rounded-3xl bg-[#066e44] p-8 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <span className="text-3xl">🔌</span>
          <div>
            <h2 className="text-2xl font-bold">{weekData.monthTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed opacity-90 max-w-4xl">
              {weekData.monthDescription}
            </p>
          </div>
        </div>
        
        {/* Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {weekData.tags.map((tag, i) => (
            <span key={i} className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Week Detail Card */}
      <div className="mt-8 rounded-3xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        <div className="p-8">
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-green-50 px-4 py-1 text-[10px] font-bold text-green-600 border border-green-100">
              {weekData.weekNumber}
            </span>
            <h3 className="text-xl font-bold text-gray-800">{weekData.weekTitle}</h3>
          </div>
          <p className="mt-2 text-sm text-gray-500">{weekData.weekSubtitle}</p>
          <p className="mt-2 text-xs font-bold text-green-600">
             🔧 Build: {weekData.mainBuild}
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-gray-100">
          {weekData.classes.map((cls, idx) => (
            <div key={idx} className={`p-8 ${idx !== 2 ? 'md:border-r border-gray-100' : ''}`}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">CLASS {cls.id}</p>
              <h4 className="mt-1 text-base font-bold text-gray-900">{cls.title}</h4>
              <p className="text-[10px] font-medium text-gray-400">{cls.duration}</p>
              
              <div className="mt-6 space-y-6">
                {cls.segments.map((seg, sIdx) => (
                  <div key={sIdx}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      {seg.label} ({seg.time})
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{seg.content}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Legend */}
        <div className="bg-[#fafafa] p-6 border-t border-gray-100 flex flex-wrap gap-6">
           <LegendItem color="bg-green-500" text={`Build: ${weekData.legend.build}`} />
           <LegendItem color="bg-blue-500" text={`Concept: ${weekData.legend.concept}`} />
           <LegendItem color="bg-orange-500" text={`Observe: ${weekData.legend.observe}`} />
        </div>
      </div>
    </section>
  );
};

const LegendItem = ({ color, text }) => (
  <div className="flex items-center gap-2">
    <div className={`h-2 w-2 rounded-full ${color}`} />
    <span className="text-[10px] font-bold text-gray-500">{text}</span>
  </div>
);

export default CurriculumWeek;