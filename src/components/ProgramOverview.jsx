import React from 'react';

const ProgramOverview = () => {
  const cards = [
    {
      icon: "🎯",
      label: "PRIMARY GOAL",
      title: "Hook & Discover",
      description: "Ignite curiosity in every student. Identify motivated learners for Phase 2 — Advanced Humanoid Robotics Engineering."
    },
    {
      icon: "👥",
      label: "TARGET STUDENTS",
      title: "Ages 7–14",
      description: "Mixed age group. No prior experience needed. No prerequisites. Open to all SMIT students."
    },
    {
      icon: "📅",
      label: "SCHEDULE",
      title: "6 Hours / Week",
      description: "3 classes per week, 2 hours each. 36 total classes over 12 weeks. 72 total contact hours."
    },
    {
      icon: "🛠️",
      label: "TEACHING METHOD",
      title: "Build First",
      description: "70% hands-on building. 20% concept discovery through doing. 10% guided theory. Never open with a slide deck."
    }
  ];

  return (
    <section className="bg-white py-20 px-8 md:px-16 lg:px-24 text-[#1a1a1a]">
      <div className="max-w-4xl">
        <h2 className="text-2xl font-bold tracking-tight">Program Overview</h2>
        <p className="mt-4 text-sm leading-relaxed text-gray-500 max-w-3xl">
          Phase 1 is a talent discovery funnel — not just a course. Every decision in this curriculum serves two goals: 
          ignite curiosity in every student, and identify the motivated few ready for Phase 2 (Advanced Humanoid Robotics Engineering).
        </p>
        
        <div className="mt-8 h-[1px] w-full bg-gray-100" />

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className="rounded-2xl border border-gray-100 bg-[#fbfbfb] p-8 transition-all hover:shadow-sm"
            >
              <div className="mb-4 text-2xl">{card.icon}</div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {card.label}
              </p>
              <h3 className="mt-2 text-xl font-bold text-blue-700">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramOverview;