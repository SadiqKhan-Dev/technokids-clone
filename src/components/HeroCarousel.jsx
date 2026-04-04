import React, { useState, useEffect } from 'react';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: "🚀 Phase 1 Enrollment Open",
      title: "Build Your",
      highlight: "First Robot",
      subtitle: "Before You Turn 12",
      description: "A revolutionary hands-on curriculum where kids ages 7-14 build real robots, learn AI fundamentals, and create smart systems — no screens, just hardware, code, and endless creativity.",
      features: ["70% Hands-on Building", "Block Programming", "Arduino & Sensors", "Real Robot Projects"],
      gradient: "from-slate-900 via-blue-900 to-indigo-900",
      accentGradient: "from-cyan-400 to-blue-500",
      image: "🤖"
    },
    {
      badge: "🧩 Learn by Doing",
      title: "From",
      highlight: "Zero to",
      subtitle: "Robotics Hero",
      description: "Start with simple circuits and progress to building intelligent systems. Our proven curriculum transforms curious kids into confident young engineers through play-based learning.",
      features: ["No Textbooks Needed", "Visual Programming", "Real Hardware Tools", "Project-Based Learning"],
      gradient: "from-purple-900 via-indigo-900 to-slate-900",
      accentGradient: "from-purple-400 to-pink-500",
      image: "💡"
    },
    {
      badge: "🎯 Future-Ready Skills",
      title: "Pakistan's Next",
      highlight: "AI Engineers",
      subtitle: "Start Here Today",
      description: "The skills kids learn today open doors to Pakistan's most in-demand careers. From robotics to artificial intelligence — they're building the future, one circuit at a time.",
      features: ["AI-Powered Thinking", "Problem Solving", "Team Collaboration", "Creative Innovation"],
      gradient: "from-slate-900 via-purple-900 to-pink-900",
      accentGradient: "from-orange-400 to-red-500",
      image: "🧠"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[currentSlide];

  return (
    <section id="home" className={`relative min-h-screen overflow-hidden bg-gradient-to-br ${current.gradient} transition-all duration-1000`}>
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Info Bar */}
        <div className="pt-24 px-6 lg:px-16">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-white/70">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-xs">Live Enrollment</span>
              </span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:inline">📍 Saylani Mass IT Training · Karachi</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs">📞 +92-XXX-XXXXXXX</span>
              <span>•</span>
              <span className="text-xs">📧 info@technokids.pk</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center px-6 lg:px-16 py-12">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 backdrop-blur-sm">
                <span className="text-sm">{current.badge}</span>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none">
                  {current.title}
                  <span className="relative inline-block mx-3">
                    <span className={`bg-gradient-to-r ${current.accentGradient} bg-clip-text text-transparent`}>
                      {current.highlight}
                    </span>
                    <div className={`absolute -inset-2 bg-gradient-to-r ${current.accentGradient} opacity-20 blur-2xl`}></div>
                  </span>
                </h1>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white/90 leading-none">
                  {current.subtitle}
                </h2>
              </div>

              {/* Description */}
              <p className="text-lg text-white/80 leading-relaxed max-w-xl">
                {current.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-3">
                {current.features.map((feature, i) => (
                  <span
                    key={i}
                    className="px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white backdrop-blur-sm"
                  >
                    ✓ {feature}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button className={`px-8 py-4 rounded-xl bg-gradient-to-r ${current.accentGradient} text-white font-bold text-lg shadow-2xl hover:scale-105 transition-all duration-300`}>
                  Start Learning Today →
                </button>
                <button className="px-8 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  📹 Watch Demo
                </button>
              </div>
            </div>

            {/* Right Side - Floating Card */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                {/* Main Card */}
                <div className="w-[450px] h-[500px] rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-10 shadow-2xl">
                  <div className="text-center space-y-6">
                    <div className="text-9xl animate-bounce" style={{ animationDuration: '3s' }}>
                      {current.image}
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold text-white">Interactive Learning</h3>
                      <p className="text-sm text-white/70">Build real projects that work every class</p>
                    </div>
                    
                    {/* Mini Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-6">
                      <div className="text-center">
                        <div className="text-3xl font-black text-cyan-400">36</div>
                        <div className="text-[10px] uppercase tracking-wider text-white/60 mt-1">Classes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-black text-purple-400">72</div>
                        <div className="text-[10px] uppercase tracking-wider text-white/60 mt-1">Hours</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-black text-pink-400">12+</div>
                        <div className="text-[10px] uppercase tracking-wider text-white/60 mt-1">Projects</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-3xl shadow-xl animate-bounce" style={{ animationDuration: '2s' }}>
                  ⚡
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl shadow-xl animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
                  🎯
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="px-6 lg:px-16 pb-8">
          <div className="flex items-center justify-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? 'w-12 h-3 bg-gradient-to-r from-cyan-400 to-blue-500'
                    : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
