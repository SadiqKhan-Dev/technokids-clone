import React from 'react';

const Progression = () => {
  const phases = [
    {
      label: "PHASE 1 - 3 MONTHS",
      title: "Block Programming",
      sub: "mBlock + Arduino hardware",
      desc: "Drag-and-drop logic. No syntax. 100% focus on robot behavior and creative thinking.",
      tag: "All students • Ages 7-14",
      bgColor: "bg-green-50",
      accent: "text-green-600"
    },
    {
      label: "PHASE 2 - YEAR 1",
      title: "MicroPython",
      sub: "Thonny IDE + ESP32",
      desc: "Transition to real code. Simple syntax. Block logic maps directly — students recognise it immediately.",
      tag: "Selected students only",
      bgColor: "bg-blue-50",
      accent: "text-blue-600"
    },
    {
      label: "PHASE 2 - YEAR 2",
      title: "Python + ROS",
      sub: "Full robotics stack",
      desc: "Advanced programming for autonomous systems, AI vision, and humanoid robot control.",
      tag: "Engineering level",
      bgColor: "bg-purple-50",
      accent: "text-purple-600"
    }
  ];

  return (
    <section className="bg-white px-8 md:px-16 lg:px-24 py-16">
      <h2 className="text-2xl font-bold tracking-tight">Programming Language Progression</h2>
      <p className="mt-4 text-sm text-gray-500 max-w-3xl leading-relaxed">
        Phase 1 uses block programming only — no Python, no syntax errors, no typing barriers. 
        The transition to real code in Phase 2 feels natural because students already understand the logic.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {phases.map((phase, idx) => (
          <div key={idx} className={`${phase.bgColor} rounded-2xl p-8 border border-gray-100`}>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{phase.label}</p>
            <h3 className={`mt-2 text-xl font-bold ${phase.accent}`}>{phase.title}</h3>
            <p className="text-xs font-semibold text-gray-500">{phase.sub}</p>
            <p className="mt-4 text-xs leading-relaxed text-gray-600">{phase.desc}</p>
            <div className="mt-6 inline-block rounded-full bg-white px-3 py-1 text-[9px] font-bold uppercase text-gray-400 shadow-sm">
              {phase.tag}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Progression;