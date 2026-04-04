import React from 'react';

const CurriculumWeek = ({ weekData }) => {
  // Only show month header if showMonthHeader is not explicitly false
  const showMonthHeader = weekData.showMonthHeader !== false;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white px-8 md:px-16 lg:px-24 py-16 font-sans">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-teal-100 to-cyan-100 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Month Header (Green Box) */}
        {showMonthHeader && (
          <div className="mb-8 rounded-3xl bg-gradient-to-br from-green-600 to-emerald-700 p-8 md:p-10 text-white shadow-2xl">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 text-3xl backdrop-blur-sm">
                🔌
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-3">{weekData.monthTitle}</h2>
                <p className="text-sm leading-relaxed opacity-90 max-w-4xl">
                  {weekData.monthDescription}
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3">
              {weekData.tags.map((tag, i) => (
                <span 
                  key={i} 
                  className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-xs font-semibold backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Week Detail Card */}
        <div className="rounded-3xl bg-white border border-gray-200 shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
          {/* Week Header */}
          <div className="bg-gradient-to-r from-slate-50 to-gray-50 p-8 border-b border-gray-200">
            <div className="flex items-center gap-4 mb-3">
              <span className="rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-5 py-2 text-xs font-bold text-white shadow-lg">
                {weekData.weekNumber}
              </span>
              <h3 className="text-2xl font-bold text-slate-800">{weekData.weekTitle}</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">{weekData.weekSubtitle}</p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-green-50 border border-green-200 px-4 py-2">
              <span className="text-lg">🔧</span>
              <p className="text-xs font-bold text-green-700">
                Build: {weekData.mainBuild}
              </p>
            </div>
          </div>

          {/* Classes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {weekData.classes.map((cls, idx) => (
              <div key={idx} className="p-8 group hover:bg-gray-50 transition-colors duration-200">
                {/* Class Header */}
                <div className="mb-6">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                    CLASS {cls.id}
                  </p>
                  <h4 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-green-600 transition-colors">
                    {cls.title}
                  </h4>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 mt-2">
                    <span className="text-xs">⏱️</span>
                    <p className="text-[10px] font-medium text-gray-600">{cls.duration}</p>
                  </div>
                </div>

                {/* Segments */}
                <div className="space-y-6">
                  {cls.segments.map((seg, sIdx) => (
                    <div key={sIdx} className="group/segment">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"></div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          {seg.label}
                        </p>
                        <span className="text-[9px] font-semibold text-gray-400">({seg.time})</span>
                      </div>
                      <p className="text-xs leading-relaxed text-gray-600 ml-4">
                        {seg.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer Legend */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-6 border-t border-gray-200">
            <div className="flex flex-wrap gap-6">
              <LegendItem 
                color="bg-gradient-to-r from-green-500 to-emerald-500" 
                text={`Build: ${weekData.legend.build}`} 
              />
              <LegendItem 
                color="bg-gradient-to-r from-blue-500 to-indigo-500" 
                text={`Concept: ${weekData.legend.concept}`} 
              />
              <LegendItem 
                color="bg-gradient-to-r from-orange-500 to-red-500" 
                text={`Observe: ${weekData.legend.observe}`} 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LegendItem = ({ color, text }) => (
  <div className="flex items-center gap-3">
    <div className={`h-3 w-3 rounded-full ${color} shadow-sm`}></div>
    <span className="text-xs font-bold text-gray-600">{text}</span>
  </div>
);

export default CurriculumWeek;
