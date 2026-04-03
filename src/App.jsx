import React from 'react';
import TechnoKidsHero from './components/TechnoKidsHero';
import ProgramOverview from './components/ProgramOverview';
import CurriculumWeek from './components/CurriculumWeek';

const week1Data = {
  monthTitle: "Month 1 — Explore & Build",
  monthDescription: "Students touch hardware for the first time. No theory dumps, no slide decks — pure hands-on exploration. Electricity, circuits, LEDs, buttons, buzzers. mBlock is introduced in Week 3 as a superpower, not a subject. Every class ends with something that works.",
  tags: ["Weeks 1-4", "12 classes · 24 hours", "Arduino basics", "LEDs, sensors, buzzers", "mBlock intro Week 3"],
  weekNumber: "WEEK 1",
  weekTitle: "What is a Robot? — Touch & Explore",
  weekSubtitle: "No kit yet. Just videos, debate, and handling components for the very first time.",
  mainBuild: "First working LED circuit lit from a battery",
  classes: [
    {
      id: 1, title: "Robots Around Us", duration: "2 hours",
      segments: [
        { label: "OPEN", time: "20 MIN", content: "Show 10 real robot videos — vacuum cleaner, factory arm, drone, self-driving car. Students vote: is this a robot? Debate why." },
        { label: "EXPLORE", time: "90 MIN", content: "Open a robot kit box together. Students handle each part. Label: which is the brain? Which gives power? No explanations — just questions." },
        { label: "SHARE", time: "10 MIN", content: "Each student names one robot they saw in Karachi this week." }
      ]
    },
    {
      id: 2, title: "Body, Brain, Power", duration: "2 hours",
      segments: [
        { label: "CONCEPT", time: "15 MIN", content: "Every robot has 3 parts: Body (structure), Brain (controller), Power (battery). Examples from the room — fan, AC, printer." },
        { label: "BUILD", time: "95 MIN", content: "Battery + wire + LED. Connect it — lights up. Reverse the wire — goes off. Students record: why does reversing the wire matter?" },
        { label: "CHALLENGE", time: "10 MIN", content: "Make 3 LEDs light from one battery. Teams figure out the wiring together." }
      ]
    },
    {
      id: 3, title: "First Arduino Circuit", duration: "2 hours",
      segments: [
        { label: "INTRO", time: "10 MIN", content: "This small board is the brain. It runs code we write. Plug into laptop via USB — it gets power." },
        { label: "BUILD", time: "100 MIN", content: "Wire LED to Arduino pin 13 via breadboard and resistor. Upload a pre-written blink sketch. LED blinks. Students change the delay number — LED blinks faster or slower." },
        { label: "EXPERIMENT", time: "10 MIN", content: "What number makes it blink fastest? What happens at 0? Explore freely." }
      ]
    }
  ],
  legend: {
    build: "Working LED circuit + Arduino blink",
    concept: "Body + Brain + Power = Robot",
    observe: "Who changes the delay number without being told?"
  }
};

function App() {
  return (
    <div className="min-h-screen bg-white">
      <TechnoKidsHero />
      <ProgramOverview />
      {/* Week 1 */}
      <CurriculumWeek weekData={week1Data} />
      
      {/* Jab aap Week 2 ka screenshot bhejenge, hum isi tarah week2Data banakar component add karenge */}
    </div>
  );
}

export default App;