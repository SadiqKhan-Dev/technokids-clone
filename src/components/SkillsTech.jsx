import React from 'react';

const SkillsTech = () => {
  const skillCategories = [
    {
      category: "HARDWARE SKILLS",
      icon: "🔧",
      gradient: "from-cyan-500 to-blue-600",
      skills: [
        { name: "Arduino Uno", level: "Beginner", icon: "🎛️" },
        { name: "Breadboard Circuits", level: "Beginner", icon: "🔌" },
        { name: "LEDs & Resistors", level: "Beginner", icon: "💡" },
        { name: "Push Buttons", level: "Beginner", icon: "🔘" },
        { name: "LDR Light Sensors", level: "Intermediate", icon: "☀️" },
        { name: "Buzzers & Sound", level: "Beginner", icon: "🔔" },
        { name: "DC Motors", level: "Intermediate", icon: "⚙️" },
        { name: "Ultrasonic Sensors", level: "Intermediate", icon: "📡" }
      ]
    },
    {
      category: "PROGRAMMING SKILLS",
      icon: "💻",
      gradient: "from-purple-500 to-pink-600",
      skills: [
        { name: "mBlock Interface", level: "Beginner", icon: "🧩" },
        { name: "Block Programming", level: "Beginner", icon: "🧱" },
        { name: "Event Handling", level: "Beginner", icon: "⚡" },
        { name: "IF/THEN Logic", level: "Beginner", icon: "🔀" },
        { name: "Loops & Timing", level: "Intermediate", icon: "🔄" },
        { name: "Variables", level: "Intermediate", icon: "📦" },
        { name: "Sensor Reading", level: "Intermediate", icon: "📊" },
        { name: "Decision Trees", level: "Advanced", icon: "🌳" }
      ]
    },
    {
      category: "SOFT SKILLS",
      icon: "🧠",
      gradient: "from-orange-500 to-red-600",
      skills: [
        { name: "Problem Solving", level: "All Levels", icon: "🎯" },
        { name: "Team Collaboration", level: "All Levels", icon: "👥" },
        { name: "Creative Thinking", level: "All Levels", icon: "💡" },
        { name: "Debugging Mindset", level: "All Levels", icon: "🔍" },
        { name: "Presentation Skills", level: "All Levels", icon: "🎤" },
        { name: "Peer Mentoring", level: "All Levels", icon: "🤝" },
        { name: "Critical Analysis", level: "All Levels", icon: "🧐" },
        { name: "Resilience", level: "All Levels", icon: "💪" }
      ]
    }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-24 px-6 md:px-16 lg:px-24">
      {/* Background Decoration */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-br from-cyan-200 to-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-gradient-to-tr from-purple-200 to-pink-200 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-100 to-red-100 px-5 py-2 mb-6">
            <span className="text-lg">⚡</span>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700">Skills & Technologies</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            What Kids Will Master
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real engineering skills. Real technologies. Real confidence. 
            Every skill is learned by building, not by memorizing.
          </p>
        </div>

        {/* Skills Grid */}
        {skillCategories.map((category, catIndex) => (
          <div key={catIndex} className="mb-16 last:mb-0">
            {/* Category Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} text-2xl shadow-lg`}>
                {category.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-800">{category.category}</h3>
                <p className="text-sm text-gray-500">{category.skills.length} skills covered</p>
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {category.skills.map((skill, skillIndex) => (
                <div 
                  key={skillIndex} 
                  className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-5 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-blue-300"
                >
                  {/* Icon */}
                  <div className="text-3xl mb-3 transition-transform duration-300 group-hover:scale-125">
                    {skill.icon}
                  </div>
                  
                  {/* Skill Name */}
                  <h4 className="text-xs font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {skill.name}
                  </h4>
                  
                  {/* Level Badge */}
                  <div className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                    skill.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                    skill.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                    skill.level === 'Advanced' ? 'bg-purple-100 text-purple-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {skill.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Tech Stack Summary */}
        <div className="mt-20 rounded-3xl bg-gradient-to-r from-slate-800 to-slate-900 p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Technology Stack
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Industry-standard tools adapted for young learners
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "mBlock 5", desc: "Visual Programming", icon: "🧩", color: "from-cyan-400 to-blue-500" },
              { name: "Arduino Uno", desc: "Microcontroller", icon: "🎛️", color: "from-teal-400 to-green-500" },
              { name: "Sensors Kit", desc: "Real-world Input", icon: "📡", color: "from-purple-400 to-pink-500" },
              { name: "Robot Chassis", desc: "Physical Output", icon: "🚗", color: "from-orange-400 to-red-500" }
            ].map((tech, index) => (
              <div key={index} className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${tech.color} text-3xl mb-4 shadow-lg`}>
                  {tech.icon}
                </div>
                <h4 className="text-sm font-bold text-white mb-1">{tech.name}</h4>
                <p className="text-xs text-gray-400">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsTech;
