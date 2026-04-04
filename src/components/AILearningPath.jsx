import React from 'react';

const AILearningPath = () => {
  const phases = [
    {
      phase: "PHASE 1",
      duration: "3 Months",
      title: "AI Discovery & Robotics Basics",
      icon: "🤖",
      gradient: "from-cyan-500 to-blue-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      skills: [
        "🧩 Block Programming (mBlock)",
        "⚡ Arduino Hardware Basics",
        "💡 LEDs, Sensors & Circuits",
        "🔧 First Robot Projects",
        "🎯 Logical Thinking",
        "👥 Team Collaboration"
      ],
      projects: ["Traffic Light System", "Automatic Night Light", "Smart Doorbell", "SOS Signal Robot"],
      age: "Ages 7-14 · All Students"
    },
    {
      phase: "PHASE 2A",
      duration: "Year 1",
      title: "MicroPython & Smart Systems",
      icon: "💻",
      gradient: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      skills: [
        "🐍 MicroPython Programming",
        "🎮 ESP32 Microcontroller",
        "📡 WiFi & IoT Projects",
        "🌡️ Advanced Sensors",
        "🔌 Circuit Design",
        "📊 Data Collection"
      ],
      projects: ["Weather Station", "Smart Home System", "Security Alarm", "Remote Control Robot"],
      age: "Selected Students · Merit-Based"
    },
    {
      phase: "PHASE 2B",
      duration: "Year 2",
      title: "Python & AI Robotics",
      icon: "🧠",
      gradient: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      skills: [
        "🐍 Python Programming",
        "🤖 ROS Robotics OS",
        "👁️ Computer Vision",
        "🎯 Machine Learning Basics",
        "🦾 Humanoid Robot Control",
        "🌐 Cloud Integration"
      ],
      projects: ["Face Recognition System", "Line Follower Robot", "Voice Assistant", "AI Decision Maker"],
      age: "Advanced Level · Engineering Track"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-24 px-6 md:px-16 lg:px-24">
      {/* Background Decoration */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-100 to-blue-100 px-5 py-2 mb-6">
            <span className="text-lg">🚀</span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Learning Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            AI Learning Path for Kids
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From first circuit to AI-powered robots — a progressive journey designed to build real engineering skills 
            naturally, without overwhelming young minds with complex syntax.
          </p>
        </div>

        {/* Phase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {phases.map((phase, index) => (
            <div key={index} className="relative group">
              {/* Connector Arrow (between phases) */}
              {index < phases.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 z-20 text-3xl text-gray-300 transform -translate-y-1/2">
                  →
                </div>
              )}
              
              <div className={`relative overflow-hidden rounded-3xl bg-white border-2 ${phase.borderColor} p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}>
                {/* Gradient Header */}
                <div className={`bg-gradient-to-r ${phase.gradient} -mx-8 -mt-8 p-6 text-white`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-90">{phase.phase}</span>
                    <span className="text-4xl">{phase.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{phase.title}</h3>
                  <span className="text-sm opacity-90">{phase.duration}</span>
                </div>

                {/* Skills List */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Skills You'll Build</p>
                  <div className="space-y-2">
                    {phase.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${phase.gradient}`}></div>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Featured Projects</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.projects.map((project, pIdx) => (
                      <span key={pIdx} className={`rounded-full ${phase.bgColor} px-3 py-1 text-xs font-medium text-gray-700`}>
                        {project}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Badge */}
                <div className={`mt-6 inline-block rounded-full ${phase.bgColor} px-4 py-2 text-xs font-bold text-gray-700`}>
                  {phase.age}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Why This Approach Section */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-slate-800 to-slate-900 p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Why Start with Block Programming?
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Young minds think logically but struggle with syntax. Block programming removes typing barriers 
                and lets kids focus on what matters — problem-solving, creativity, and building real things that work.
              </p>
              <div className="space-y-3">
                {[
                  "No syntax errors to frustrate beginners",
                  "Visual logic maps to real code naturally",
                  "Instant feedback — drag blocks, see results",
                  "Smooth transition to Python in Phase 2"
                ].map((reason, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 flex items-center justify-center text-white text-xs font-bold">
                      ✓
                    </div>
                    <span className="text-sm text-gray-300">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🧩→💻→🤖</div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider font-bold">From Blocks to AI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AILearningPath;
