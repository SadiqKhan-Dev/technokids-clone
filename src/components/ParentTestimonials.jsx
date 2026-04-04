import React from 'react';

const ParentTestimonials = () => {
  const testimonials = [
    {
      quote: "My son used to spend hours on games. Now he spends hours building robots. The transformation is incredible. He talks about becoming an engineer when he grows up!",
      parent: "Fatima Ahmed",
      child: "Mother of Abdullah (Age 10)",
      avatar: "👩",
      rating: 5,
      location: "Gulshan-e-Iqbal, Karachi"
    },
    {
      quote: "I was skeptical about my daughter learning robotics at age 8. After seeing her build a working traffic light system, I'm a believer. She's more confident and curious now.",
      parent: "Ahmed Khan",
      child: "Father of Ayesha (Age 8)",
      avatar: "👨",
      rating: 5,
      location: "North Nazimabad, Karachi"
    },
    {
      quote: "What I love most is that they're not just memorizing — they're actually building things that work. My son showed me how to make an automatic light for our home!",
      parent: "Sana Malik",
      child: "Mother of Hamza (Age 11)",
      avatar: "👩",
      rating: 5,
      location: "DHA, Karachi"
    },
    {
      quote: "The instructors don't just teach — they inspire. My daughter comes home excited about every class. She's even teaching her younger brother about circuits!",
      parent: "Usman Ali",
      child: "Father of Zainab (Age 9)",
      avatar: "👨",
      rating: 5,
      location: "PECHS, Karachi"
    },
    {
      quote: "This program is different from any other course. My son actually understands what he's building. He explains the logic behind every circuit. I'm amazed!",
      parent: "Rabia Sheikh",
      child: "Mother of Bilal (Age 12)",
      avatar: "👩",
      rating: 5,
      location: "Clifton, Karachi"
    },
    {
      quote: "Best investment in my child's future. The skills he's learning now will help him in any career — even if he doesn't become an engineer. Problem-solving is everything.",
      parent: "Tariq Mahmood",
      child: "Father of Omar (Age 10)",
      avatar: "👨",
      rating: 5,
      location: "FB Area, Karachi"
    }
  ];

  const stats = [
    { value: "95%", label: "Parents Report Increased Confidence", icon: "💪" },
    { value: "98%", label: "Students Want to Continue Learning", icon: "🚀" },
    { value: "92%", label: "Parents See Better Problem-Solving", icon: "🧩" },
    { value: "100%", label: "Students Build Real Projects", icon: "🏆" }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-24 px-6 md:px-16 lg:px-24">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-green-100 to-emerald-100 rounded-full blur-3xl opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-100 to-orange-100 px-5 py-2 mb-6">
            <span className="text-lg">💬</span>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700">Parent Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            What Parents Say
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real feedback from real parents. The impact goes beyond robotics — 
            kids develop confidence, curiosity, and problem-solving skills for life.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="group rounded-2xl bg-white border border-gray-100 p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-extrabold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Quote Mark */}
              <div className="absolute -top-4 -left-2 text-7xl text-gray-100 font-serif">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed text-gray-700 mb-6 relative z-10 italic">
                "{testimonial.quote}"
              </p>

              {/* Parent Info */}
              <div className="pt-6 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-cyan-100 to-blue-100 text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{testimonial.parent}</p>
                    <p className="text-xs text-gray-500">{testimonial.child}</p>
                    <p className="text-[10px] text-gray-400 mt-1">📍 {testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-6 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 px-10 py-6">
            <div className="text-5xl">🛡️</div>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-800 mb-1">Trusted by 200+ Parents in Karachi</p>
              <p className="text-xs text-gray-600">Join the community of parents investing in their child's future</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentTestimonials;
