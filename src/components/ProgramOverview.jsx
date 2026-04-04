import React from 'react';

const ProgramOverview = () => {
  const cards = [
    {
      icon: "🎯",
      gradient: "from-cyan-500 to-blue-600",
      label: "PRIMARY MISSION",
      title: "Ignite AI Curiosity",
      description: "Discover and nurture future AI engineers through hands-on robotics. Identify passionate learners ready for advanced humanoid robotics engineering."
    },
    {
      icon: "👦👧",
      gradient: "from-purple-500 to-pink-600",
      label: "TARGET EXPLORERS",
      title: "Ages 7–14 Years",
      description: "No prior experience needed. Mixed-age collaborative learning where young minds explore AI, robotics, and engineering through play."
    },
    {
      icon: "⏰",
      gradient: "from-orange-500 to-red-600",
      label: "LEARNING SCHEDULE",
      title: "6 Hours / Week",
      description: "3 immersive sessions per week, 2 hours each. 36 total classes across 12 weeks. 72 hours of pure building and discovery."
    },
    {
      icon: "🛠️",
      gradient: "from-green-500 to-emerald-600",
      label: "TEACHING PHILOSOPHY",
      title: "Build First, Learn Naturally",
      description: "70% hands-on building. 20% discovery through experimentation. 10% guided concepts. Every class ends with a working project students created themselves."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-24 px-6 md:px-16 lg:px-24">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 mb-6">
            <span className="text-sm">📚</span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Program Overview</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            Where Future AI Engineers Begin
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Phase 1 is a talent discovery journey — not just a course. Every activity ignites curiosity, 
            every project builds confidence, and every student discovers their potential to shape tomorrow's AI world.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Gradient Top Border */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient}`}></div>
              
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${card.gradient} text-3xl mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                {card.icon}
              </div>
              
              {/* Content */}
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                {card.label}
              </p>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {card.description}
              </p>
              
              {/* Hover Effect Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 transition-opacity duration-300 -z-10 group-hover:opacity-5`}></div>
            </div>
          ))}
        </div>

        {/* Key Metrics Bar */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-slate-800 to-slate-900 p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                100%
              </div>
              <div className="text-xs uppercase tracking-wider text-gray-400">Hands-On Learning</div>
            </div>
            <div className="text-white">
              <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                0
              </div>
              <div className="text-xs uppercase tracking-wider text-gray-400">Textbooks Required</div>
            </div>
            <div className="text-white">
              <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">
                12+
              </div>
              <div className="text-xs uppercase tracking-wider text-gray-400">Real Projects Built</div>
            </div>
            <div className="text-white">
              <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                ∞
              </div>
              <div className="text-xs uppercase tracking-wider text-gray-400">Possibilities Created</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramOverview;
