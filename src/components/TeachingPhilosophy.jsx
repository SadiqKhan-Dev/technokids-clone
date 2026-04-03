import React from 'react';

const TeachingPhilosophy = () => {
  const points = [
    { id: 1, title: "Play then learn.", text: "Build something first. Explain the concept it demonstrates second. Never open with a lecture." },
    { id: 2, title: "Something works every class.", text: "Every 2-hour session ends with a working result the student made themselves." },
    { id: 3, title: "Pakistan context always.", text: "Every real-world example is local — WAPDA load-shedding, traffic signals, home security, factory gates." },
    { id: 4, title: "Mistakes are progress.", text: '"Why didn\'t it work?" is the best question. Instructors never fix — they ask questions back.' },
    { id: 5, title: "Mixed ages help each other.", text: "Older students mentor younger ones. Younger students inspire with fearless building." },
    { id: 6, title: "Observe, don't test.", text: "No written exams. Instructors identify talent by watching students build, debug, and help each other." },
  ];

  return (
    <section className="bg-white px-8 md:px-16 lg:px-24 py-10">
      <div className="rounded-3xl bg-[#f0f7ff] p-10">
        <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600">Teaching Philosophy — Every Session, Every Week</h3>
        <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {points.map((point) => (
            <div key={point.id} className="flex gap-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                {point.id}
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">{point.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-gray-600">{point.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeachingPhilosophy;