import React, { useState } from 'react';

const CurriculumTabs = () => {
  const [activeMonth, setActiveMonth] = useState(0);

  const months = [
    {
      title: "Month 1",
      subtitle: "Explore & Build",
      icon: "🔌",
      description: "Students touch hardware for the first time. No theory dumps, no slide decks — pure hands-on exploration.",
      weeks: [
        {
          week: "Week 1-2",
          title: "What is a Robot?",
          topics: ["Robot components", "First LED circuit", "Arduino basics", "Body-Brain-Power model"],
          project: "Working LED circuit from battery"
        },
        {
          week: "Week 3-4",
          title: "Electronics Playground",
          topics: ["RGB color mixing", "Push buttons & buzzers", "mBlock intro", "Traffic light challenge"],
          project: "RGB traffic light + doorbell"
        },
        {
          week: "Week 5-6",
          title: "Code Meets Hardware",
          topics: ["First block code", "Blink patterns", "IF/THEN logic", "SOS distress signal"],
          project: "SOS blinker in mBlock"
        },
        {
          week: "Week 7-8",
          title: "Light Sensors",
          topics: ["LDR sensor", "Automatic night light", "Student inventions", "Mini showcase"],
          project: "Smart light system"
        }
      ],
      gradient: "from-green-500 to-emerald-600"
    },
    {
      title: "Month 2",
      subtitle: "Move & Sense",
      icon: "🏎️",
      description: "Students add motors and wheels. Their mBlock code now physically moves something across the room.",
      weeks: [
        {
          week: "Week 9-10",
          title: "Motors & Movement",
          topics: ["DC motors", "Motor driver", "Speed control", "Direction control"],
          project: "Moving robot car"
        },
        {
          week: "Week 11-12",
          title: "Ultrasonic Sensors",
          topics: ["Distance measurement", "Obstacle avoidance", "Smart navigation", "Decision logic"],
          project: "Obstacle avoiding robot"
        },
        {
          week: "Week 13-14",
          title: "Line Follower",
          topics: ["IR sensors", "Line detection", "Calibration", "PID basics"],
          project: "Line follower robot"
        },
        {
          week: "Week 15-16",
          title: "Mini Competition",
          topics: ["Race preparation", "Debugging", "Optimization", "Team strategy"],
          project: "Robot race competition"
        }
      ],
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Month 3",
      subtitle: "Create & Innovate",
      icon: "💡",
      description: "Students combine everything learned to solve real problems. The innovation month.",
      weeks: [
        {
          week: "Week 17-18",
          title: "Smart Home Project",
          topics: ["Multiple sensors", "Home automation", "User interface", "System design"],
          project: "Smart home prototype"
        },
        {
          week: "Week 19-20",
          title: "Advanced Projects",
          topics: ["Student choice", "Complex systems", "Integration", "Testing"],
          project: "Custom innovation"
        },
        {
          week: "Week 21-22",
          title: "Final Project",
          topics: ["Problem identification", "Solution design", "Build & test", "Documentation"],
          project: "Capstone project"
        },
        {
          week: "Week 23-24",
          title: "Showcase & Celebration",
          topics: ["Presentations", "Peer review", "Parent demo", "Certificates"],
          project: "Public exhibition"
        }
      ],
      gradient: "from-orange-500 to-red-600"
    }
  ];

  const activeData = months[activeMonth];

  return (
    <section id="curriculum" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 px-5 py-2 mb-6">
            <span className="text-lg">📚</span>
            <span className="text-xs font-bold uppercase tracking-wider text-green-700">Curriculum</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            12-Week Learning Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Structured progression from basics to advanced projects — every week builds new skills
          </p>
        </div>

        {/* Month Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {months.map((month, index) => (
            <button
              key={index}
              onClick={() => setActiveMonth(index)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${
                index === activeMonth
                  ? `bg-gradient-to-r ${month.gradient} text-white shadow-xl scale-105`
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="text-2xl">{month.icon}</span>
              <div className="text-left">
                <div className="text-sm">{month.title}</div>
                <div className="text-xs opacity-80">{month.subtitle}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Active Month Content */}
        <div className={`rounded-3xl bg-gradient-to-br ${activeData.gradient} p-10 text-white shadow-2xl mb-8`}>
          <div className="flex items-start gap-6 mb-6">
            <div className="text-6xl">{activeData.icon}</div>
            <div>
              <h3 className="text-3xl font-bold mb-3">{activeData.title} — {activeData.subtitle}</h3>
              <p className="text-base opacity-90 leading-relaxed">{activeData.description}</p>
            </div>
          </div>
        </div>

        {/* Weeks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeData.weeks.map((weekData, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border-2 border-gray-100 p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
            >
              {/* Week Badge */}
              <div className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-600 mb-4">
                {weekData.week}
              </div>

              {/* Title */}
              <h4 className="text-lg font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">
                {weekData.title}
              </h4>

              {/* Topics */}
              <div className="space-y-2 mb-6">
                {weekData.topics.map((topic, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-blue-500 mt-0.5">✓</span>
                    <span>{topic}</span>
                  </div>
                ))}
              </div>

              {/* Project */}
              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-1">🎯 Project:</p>
                <p className="text-sm font-semibold text-slate-800">{weekData.project}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Curriculum Button */}
        <div className="text-center mt-12">
          <button className="px-10 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Download Full Curriculum PDF →
          </button>
        </div>
      </div>
    </section>
  );
};

export default CurriculumTabs;
