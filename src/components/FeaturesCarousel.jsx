import React, { useState } from 'react';

const FeaturesCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const features = [
    {
      icon: "🎯",
      title: "Build First, Learn Naturally",
      description: "70% hands-on building, 20% discovery through experimentation, 10% guided concepts. Every class ends with a working project students created themselves.",
      details: ["No theory dumps", "Learn by doing", "Real working projects", "Instant feedback"],
      gradient: "from-cyan-500 to-blue-600",
      bgColor: "bg-cyan-50"
    },
    {
      icon: "🧩",
      title: "Block Programming Magic",
      description: "Visual drag-and-drop logic with mBlock. No syntax errors, no typing barriers — just pure creative thinking and problem-solving from day one.",
      details: ["Visual interface", "No typing needed", "Drag & drop blocks", "Instant results"],
      gradient: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: "🔧",
      title: "Real Hardware & Sensors",
      description: "Students work with Arduino boards, LEDs, buttons, buzzers, light sensors, motors — real engineering tools used by professionals worldwide.",
      details: ["Arduino Uno boards", "Multiple sensors", "Circuits & wiring", "Professional tools"],
      gradient: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50"
    },
    {
      icon: "👥",
      title: "Collaborative Learning",
      description: "Mixed-age groups where older students mentor younger ones. Team challenges build communication, leadership, and peer learning skills.",
      details: ["Ages 7-14 together", "Peer mentoring", "Team challenges", "Leadership skills"],
      gradient: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50"
    },
    {
      icon: "🏆",
      title: "Project-Based Assessment",
      description: "No written exams. Students are evaluated through their ability to build, debug, present, and explain their projects — real skills over memorization.",
      details: ["No written tests", "Build to assess", "Present & explain", "Real-world skills"],
      gradient: "from-pink-500 to-rose-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: "🚀",
      title: "Career-Ready Pathway",
      description: "Clear progression from block programming to Python, AI, and robotics engineering. Students build a portfolio of real projects from day one.",
      details: ["3-phase pathway", "Portfolio building", "Industry skills", "Future careers"],
      gradient: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50"
    }
  ];

  return (
    <section id="programs" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 px-5 py-2 mb-6">
            <span className="text-lg">✨</span>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            What Makes Us Different
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A proven methodology that transforms curious kids into confident young engineers
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* Top Gradient Line */}
              <div className={`h-1 bg-gradient-to-r ${feature.gradient}`}></div>

              <div className="p-8">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${feature.bgColor} text-4xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-gray-600 mb-6">
                  {feature.description}
                </p>

                {/* Details */}
                <div className="grid grid-cols-2 gap-2">
                  {feature.details.map((detail, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.gradient}`}></div>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesCarousel;
