import React from 'react';

const InstructorGuide = () => {
  const principles = [
    {
      number: "01",
      title: "Never Open with a Lecture",
      description: "Start every class with something students can touch, build, or explore. Theory comes after experience, not before.",
      example: "Example: Show a working traffic light first, then let them explore how it works.",
      icon: "🚫📖"
    },
    {
      number: "02",
      title: "Something Works Every Class",
      description: "Every 2-hour session must end with a working result that the student made themselves. This builds confidence and excitement.",
      example: "Example: By the end of Class 1, every student has lit an LED from a battery.",
      icon: "✅⚡"
    },
    {
      number: "03",
      title: "Pakistan Context Always",
      description: "Every real-world example must be local and relatable. Connect learning to students' daily lives in Karachi.",
      example: "Example: 'This is how street lights on Shahrah-e-Faisal work.'",
      icon: "🇵🇰🌟"
    },
    {
      number: "04",
      title: "Mistakes Are Progress",
      description: "'Why didn't it work?' is the best question. Instructors never fix — they ask questions back. Debugging is learning.",
      example: "Instead of: 'Let me fix it.' Ask: 'What do you think happened?'",
      icon: "🔍💪"
    },
    {
      number: "05",
      title: "Mixed Ages Help Each Other",
      description: "Older students mentor younger ones. Younger students inspire with fearless building. Age diversity is a strength.",
      example: "A 13-year-old explaining circuits to a 7-year-old learns more than both realize.",
      icon: "👥🤝"
    },
    {
      number: "06",
      title: "Observe, Don't Test",
      description: "No written exams. Identify talent by watching students build, debug, and help each other. Real skills show in action.",
      example: "Track: Who solves problems alone? Who helps others? Who invents beyond the brief?",
      icon: "👁️📝"
    }
  ];

  const selectionCriteria = [
    { criterion: "Curiosity Level", description: "Asks questions beyond the brief", icon: "🤔" },
    { criterion: "Persistence", description: "Keeps trying when things fail", icon: "💪" },
    { criterion: "Problem Solving", description: "Finds solutions without asking", icon: "🎯" },
    { criterion: "Team Help", description: "Helps other students debug", icon: "🤝" },
    { criterion: "Creativity", description: "Builds beyond instructions", icon: "💡" },
    { criterion: "Ownership", description: "Takes pride in their work", icon: "⭐" }
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24 px-6 md:px-16 lg:px-24">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 px-5 py-2 mb-6">
            <span className="text-lg">👨‍🏫</span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Instructor Guide</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            Teaching Philosophy
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every session, every week — these principles guide our instructors to create 
            transformative learning experiences, not just classes.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {principles.map((principle, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-gray-50 to-white border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Number */}
              <div className="absolute -top-4 -right-4 text-8xl font-black text-gray-100 group-hover:text-blue-100 transition-colors">
                {principle.number}
              </div>

              {/* Icon */}
              <div className="text-4xl mb-6">{principle.icon}</div>

              {/* Content */}
              <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 mb-6">
                {principle.description}
              </p>

              {/* Example Box */}
              <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
                <p className="text-xs text-blue-800 leading-relaxed">
                  <span className="font-bold">💡 Example:</span> {principle.example}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Student Selection Section */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-800 to-slate-900 p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Phase 2 Selection Criteria
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              No written tests. Selection based entirely on 12 weeks of instructor observation.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
            {selectionCriteria.map((item, index) => (
              <div key={index} className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:scale-105">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-sm font-bold text-white mb-2">{item.criterion}</h4>
                <p className="text-xs text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/10 border border-white/20 px-6 py-3 backdrop-blur-sm">
              <span className="text-2xl">🎯</span>
              <span className="text-sm font-bold text-white">
                Quality Over Quantity — Selecting Passionate Future Engineers
              </span>
            </div>
          </div>
        </div>

        {/* Weekly Structure */}
        <div className="mt-16 rounded-3xl bg-gradient-to-b from-cyan-50 to-blue-50 border border-cyan-200 p-8 md:p-12">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
            Typical 2-Hour Class Structure
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-cyan-500 text-white font-bold">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Open & Explore</h4>
                  <p className="text-xs text-gray-500">15-20 minutes</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Hook students with a video, demo, or challenge. Get them excited about what they'll build.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-bold">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Build & Experiment</h4>
                  <p className="text-xs text-gray-500">90-100 minutes</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Hands-on building time. Students construct, test, fail, debug, and succeed. Instructor guides with questions.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-500 text-white font-bold">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Share & Celebrate</h4>
                  <p className="text-xs text-gray-500">10 minutes</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Every student presents their work. Celebrate successes and explain failures. End on a high note.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorGuide;
