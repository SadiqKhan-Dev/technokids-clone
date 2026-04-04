import React from 'react';

const StudentProjects = () => {
  const projects = [
    {
      title: "Smart Traffic Light System",
      icon: "🚦",
      description: "Students build a working traffic light with Red, Yellow, and Green LEDs using Arduino programming. Just like real signals on Karachi roads!",
      week: "Week 2",
      skills: ["Circuits", "LEDs", "Timing Logic", "Problem Solving"],
      difficulty: "Beginner",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      title: "Automatic Night Light",
      icon: "🌙",
      description: "Using light sensors (LDR), students create a smart light that turns on automatically when it gets dark — like street lights on Shahrah-e-Faisal!",
      week: "Week 4",
      skills: ["LDR Sensor", "IF/THEN Logic", "Threshold Setting", "Real-World Application"],
      difficulty: "Intermediate",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      title: "SOS Distress Signal Robot",
      icon: "🆘",
      description: "Students program an LED to blink SOS in Morse code — 3 short, 3 long, 3 short — using mBlock visual programming blocks.",
      week: "Week 3",
      skills: ["mBlock", "Pattern Recognition", "Timing", "Creativity"],
      difficulty: "Beginner",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Smart Doorbell Alarm",
      icon: "🔔",
      description: "A push-button doorbell that plays different tones based on how many times you press it. Students compete to create the most creative alarm!",
      week: "Week 2",
      skills: ["Buttons", "Buzzers", "User Input", "Competition"],
      difficulty: "Beginner",
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "Student-Invented System",
      icon: "💡",
      description: "Month 1 finale: Students design their own smart system to solve a real problem at home, school, or in their neighbourhood. Pure innovation!",
      week: "Week 4",
      skills: ["Creative Thinking", "Problem Solving", "Presentation", "Innovation"],
      difficulty: "Advanced",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      title: "Decision-Making Robot",
      icon: "🤖",
      description: "First real AI-like decision system: IF button pressed THEN LED on, ELSE off. Students invent their own unusual conditions and share with class.",
      week: "Week 3",
      skills: ["IF/THEN Logic", "Boolean Thinking", "Invention", "Sharing"],
      difficulty: "Intermediate",
      gradient: "from-pink-500 to-rose-600"
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-blue-100 text-blue-700';
      case 'Advanced': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-24 px-6 md:px-16 lg:px-24">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 px-5 py-2 mb-6">
            <span className="text-lg">🏆</span>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Project Showcase</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            Real Projects. Real Learning.
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every class ends with something that works. Every week builds new skills. 
            Here's what young engineers create in their first 12 weeks.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Icon Badge */}
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${project.gradient} text-4xl mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                {project.icon}
              </div>

              {/* Difficulty Badge */}
              <div className="absolute top-6 right-6">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${getDifficultyColor(project.difficulty)}`}>
                  {project.difficulty}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 mb-6">
                {project.description}
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Week Info */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  {project.week}
                </span>
                <span className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 px-8 py-6">
            <div className="text-4xl">🎓</div>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-800">Every Student Becomes a Builder</p>
              <p className="text-xs text-gray-600">No passive learning. Only active creation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentProjects;
