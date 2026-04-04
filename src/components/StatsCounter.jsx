import React, { useState, useEffect, useRef } from 'react';

const StatsCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({ students: 0, classes: 0, projects: 0, satisfaction: 0 });
  const sectionRef = useRef(null);

  const stats = [
    { label: "Students Trained", value: 200, suffix: "+", icon: "👦👧", color: "from-cyan-500 to-blue-600" },
    { label: "Total Classes", value: 36, suffix: "", icon: "🎓", color: "from-purple-500 to-pink-600" },
    { label: "Projects Built", value: 12, suffix: "+", icon: "🛠️", color: "from-orange-500 to-red-600" },
    { label: "Parent Satisfaction", value: 95, suffix: "%", icon: "⭐", color: "from-green-500 to-emerald-600" }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = Math.min(step / steps, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setCounts({
          students: Math.floor(easedProgress * 200),
          classes: Math.floor(easedProgress * 36),
          projects: Math.floor(easedProgress * 12),
          satisfaction: Math.floor(easedProgress * 95)
        });

        if (step >= steps) {
          clearInterval(timer);
          setCounts({ students: 200, classes: 36, projects: 12, satisfaction: 95 });
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const countValues = [counts.students, counts.classes, counts.projects, counts.satisfaction];

  return (
    <section ref={sectionRef} className="relative py-20 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Trusted by <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">200+</span> Families
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Real results from real learning. Here's the impact of our program.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105"
            >
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>

              {/* Counter */}
              <div className={`text-5xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {countValues[index]}{stat.suffix}
              </div>

              {/* Label */}
              <div className="text-sm text-white/70 font-medium">
                {stat.label}
              </div>

              {/* Hover Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
