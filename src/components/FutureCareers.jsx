import React from 'react';

const FutureCareers = () => {
  const careers = [
    {
      title: "Robotics Engineer",
      icon: "🤖",
      salary: "PKR 80,000-150,000/mo",
      description: "Design and build robots for manufacturing, healthcare, agriculture, and space exploration.",
      skills: ["Arduino", "Python", "Sensors", "Mechanical Design"],
      gradient: "from-cyan-500 to-blue-600",
      growth: "High Demand"
    },
    {
      title: "AI/ML Engineer",
      icon: "🧠",
      salary: "PKR 100,000-250,000/mo",
      description: "Create intelligent systems that learn from data. Build AI models for vision, speech, and decision-making.",
      skills: ["Python", "TensorFlow", "Data Science", "Neural Networks"],
      gradient: "from-purple-500 to-pink-600",
      growth: "Very High Demand"
    },
    {
      title: "IoT Developer",
      icon: "🌐",
      salary: "PKR 70,000-140,000/mo",
      description: "Connect devices to create smart homes, cities, and factories. Build the Internet of Things.",
      skills: ["ESP32", "WiFi", "Cloud", "Mobile Apps"],
      gradient: "from-orange-500 to-red-600",
      growth: "Growing Fast"
    },
    {
      title: "Automation Engineer",
      icon: "⚙️",
      salary: "PKR 90,000-180,000/mo",
      description: "Automate factories, farms, and businesses. Make systems work smarter and faster.",
      skills: ["PLC", "Sensors", "Motors", "Control Systems"],
      gradient: "from-green-500 to-emerald-600",
      growth: "High Demand"
    },
    {
      title: "Computer Vision Engineer",
      icon: "👁️",
      salary: "PKR 120,000-300,000/mo",
      description: "Teach machines to see and understand images. Used in security, healthcare, and self-driving cars.",
      skills: ["OpenCV", "Python", "AI Models", "Image Processing"],
      gradient: "from-pink-500 to-rose-600",
      growth: "Explosive Growth"
    },
    {
      title: "Drone Engineer",
      icon: "🚁",
      salary: "PKR 80,000-200,000/mo",
      description: "Design drones for delivery, surveillance, agriculture, and disaster management in Pakistan.",
      skills: ["Flight Control", "GPS", "Cameras", "Programming"],
      gradient: "from-blue-500 to-indigo-600",
      growth: "Emerging Field"
    }
  ];

  const getGrowthColor = (growth) => {
    switch(growth) {
      case 'High Demand': return 'bg-green-100 text-green-700';
      case 'Very High Demand': return 'bg-purple-100 text-purple-700';
      case 'Growing Fast': return 'bg-blue-100 text-blue-700';
      case 'Explosive Growth': return 'bg-orange-100 text-orange-700';
      case 'Emerging Field': return 'bg-cyan-100 text-cyan-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-24 px-6 md:px-16 lg:px-24">
      {/* Background Decoration */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tr from-purple-200 to-pink-200 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 px-5 py-2 mb-6">
            <span className="text-lg">🚀</span>
            <span className="text-xs font-bold uppercase tracking-wider text-green-700">Future Careers</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            Where This Journey Leads
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The skills kids learn today open doors to Pakistan's most in-demand careers. 
            AI and robotics engineers are shaping the future — and they're starting now.
          </p>
        </div>

        {/* Careers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {careers.map((career, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Growth Badge */}
              <div className="absolute top-6 right-6">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${getGrowthColor(career.growth)}`}>
                  {career.growth}
                </span>
              </div>

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${career.gradient} text-4xl mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                {career.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                {career.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 mb-4">
                {career.description}
              </p>

              {/* Salary */}
              <div className="rounded-xl bg-gradient-to-r from-slate-50 to-gray-50 border border-gray-200 p-3 mb-4">
                <p className="text-xs text-gray-500 mb-1">Expected Salary</p>
                <p className="text-sm font-bold text-slate-800">{career.salary}</p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {career.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Motivational Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 p-8 md:p-12 shadow-2xl text-center">
          <div className="text-6xl mb-6">🌟</div>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pakistan's Future is in Their Hands
          </h3>
          <p className="text-base md:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed mb-6">
            Every robot built, every line of code written, every problem solved — 
            these are the first steps toward becoming the engineers who will transform Pakistan.
          </p>
          <div className="inline-flex items-center gap-4 rounded-full bg-white/20 px-8 py-4 backdrop-blur-sm">
            <span className="text-2xl">🇵🇰</span>
            <span className="text-sm font-bold text-white uppercase tracking-wider">
              Made in Karachi · Ready for the World
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Your Child's Journey Timeline</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 to-purple-500 hidden md:block"></div>
            
            {/* Timeline Items */}
            <div className="space-y-12">
              {[
                { age: "Age 7-9", milestone: "Discovers love for building", icon: "🧩", desc: "Falls in love with creating things that work" },
                { age: "Age 10-12", milestone: "Masters logic & circuits", icon: "💡", desc: "Confidently builds smart systems and solves problems" },
                { age: "Age 13-14", milestone: "Codes in Python", icon: "💻", desc: "Writes real code and controls advanced robots" },
                { age: "Age 15-16", milestone: "Builds AI projects", icon: "🧠", desc: "Creates computer vision and machine learning systems" },
                { age: "Age 17-18", milestone: "Career-ready engineer", icon: "🚀", desc: "Ready for university or professional work" }
              ].map((item, index) => (
                <div key={index} className={`relative flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}>
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm inline-block">
                      <div className="text-3xl mb-2">{item.icon}</div>
                      <h4 className="text-lg font-bold text-slate-800 mb-1">{item.age}</h4>
                      <p className="text-sm font-semibold text-blue-600 mb-2">{item.milestone}</p>
                      <p className="text-xs text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg z-10">
                    {index + 1}
                  </div>
                  
                  {/* Spacer */}
                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureCareers;
