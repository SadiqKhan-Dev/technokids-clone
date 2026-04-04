import React from 'react';
import TechnoKidsHero from './components/TechnoKidsHero';
import ProgramOverview from './components/ProgramOverview';
import AILearningPath from './components/AILearningPath';
import StudentProjects from './components/StudentProjects';
import SkillsTech from './components/SkillsTech';
import InstructorGuide from './components/InstructorGuide';
import FutureCareers from './components/FutureCareers';
import ParentTestimonials from './components/ParentTestimonials';
import CurriculumWeek from './components/CurriculumWeek';
import Month2Header from "./components/Month2Header.jsx"
import Footer from './components/Footer';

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


const week2Data = {
  monthTitle: "Month 1 — Explore & Build",
  monthDescription: "Students touch hardware for the first time. No theory dumps, no slide decks — pure hands-on exploration. Electricity, circuits, LEDs, buttons, buzzers. mBlock is introduced in Week 3 as a superpower, not a subject. Every class ends with something that works.",
  tags: ["Weeks 1-4", "12 classes · 24 hours", "Arduino basics", "LEDs, sensors, buzzers", "mBlock intro Week 3"],
  weekNumber: "WEEK 2",
  weekTitle: "Electronics Playground — LEDs, Buttons, Buzzers",
  weekSubtitle: "Experiment freely. Doorbell circuit. Teams build a traffic light with no instructions.",
  mainBuild: "RGB traffic light + custom doorbell circuit",
  classes: [
    {
      id: 4, title: "RGB Color Mixing", duration: "2 hours",
      segments: [
        { label: "CONCEPT", time: "10 MIN", content: "RGB LED has 3 internal LEDs — Red, Green, Blue. Combine them to make any color." },
        { label: "BUILD", time: "100 MIN", content: "Connect RGB LED to Arduino. Students connect different pins — Red, Red+Blue=Purple, all on=White. Free color mixing. Who makes the most colors?" },
        { label: "SHARE", time: "10 MIN", content: "Each student presents their favorite color combo and the pin setup used." }
      ]
    },
    {
      id: 5, title: "Push Button + Buzzer", duration: "2 hours",
      segments: [
        { label: "CONCEPT", time: "10 MIN", content: "Robots use inputs (buttons/sensors) and give outputs (LEDs/buzzers). This is how every electric device works." },
        { label: "BUILD", time: "100 MIN", content: "Wire push button → LED + buzzer. Press = light + sound. Students design their own alarm pattern. Teams compete: most interesting alarm wins." },
        { label: "DOORBELL", time: "10 MIN", content: "Make a doorbell — 1 press = 2 beeps, 2 presses = different tone. Teams compete." }
      ]
    },
    {
      id: 6, title: "Traffic Light Challenge", duration: "2 hours",
      segments: [
        { label: "CHALLENGE", time: "120 MIN", content: "Build a Pakistan traffic light — Red (stop), Yellow (ready), Green (go) — using 3 LEDs. NO instructions given. Students figure out the wiring from everything learned so far. Instructor only asks questions: 'What does pin 13 do?'" },
        { label: "DEMO", time: "10 MIN", content: "Each student presents their traffic light. Class votes on most creative design." }
      ]
    }
  ],
  legend: {
    build: "Doorbell circuit + traffic light",
    concept: "Input → Process → Output",
    observe: "Who solves the traffic light without asking for help?"
  }
};

const week3Data = {
  monthTitle: "Month 1 — Explore & Build",
  monthDescription: "Students touch hardware for the first time. No theory dumps, no slide decks — pure hands-on exploration...",
  tags: ["Weeks 1-4", "12 classes · 24 hours", "Arduino basics", "LEDs, sensors, buzzers", "mBlock intro Week 3"],
  weekNumber: "WEEK 3",
  weekTitle: "Hello mBlock — Code Meets Hardware",
  weekSubtitle: "First block code. Drag → Upload → LED lights up from a click. The magic moment.",
  mainBuild: "SOS blinker + IF/THEN button-controlled LED in mBlock",
  classes: [
    {
      id: 7, title: "Drag Your First Block", duration: "2 hours",
      segments: [
        { label: "INTRO", time: "10 MIN", content: "Open mBlock. Show the interface — blocks on left, canvas on right. 'This is how we will talk to the robot.'" },
        { label: "BUILD", time: "100 MIN", content: "Find the 'LED pin 13 ON' block. Drag it. Click green flag. LED lights up. This is the magic moment — silence, then amazement. Students explore all blocks freely for 60 min." },
        { label: "SHARE", time: "10 MIN", content: "What else can you control? Students try buzzer, different pins." }
      ]
    },
    {
      id: 8, title: "Blink Patterns & Timing", duration: "2 hours",
      segments: [
        { label: "CONCEPT", time: "10 MIN", content: "Computers follow instructions in order. Add 'wait' blocks to create timing. Faster number = faster blink." },
        { label: "BUILD", time: "100 MIN", content: "Challenge: make an SOS distress signal — 3 short blinks, 3 long, 3 short. Teams race to complete first using wait blocks. Then make a custom pattern of your choice." },
        { label: "COMPETE", time: "10 MIN", content: "Show patterns to class. Fastest team celebrates." }
      ]
    },
    {
      id: 9, title: "IF → THEN Logic", duration: "2 hours",
      segments: [
        { label: "CONCEPT", time: "15 MIN", content: "IF/THEN is how robots make decisions. 'IF it is dark, THEN turn on the light.' Students give real-life examples from Karachi." },
        { label: "BUILD", time: "95 MIN", content: "Add push button. mBlock: IF button pressed → LED ON. ELSE → LED OFF. First real decision logic. Students invent their own conditions — IF pressed twice, IF held for 3 seconds." },
        { label: "INVENT", time: "10 MIN", content: "Who can make the most unusual condition? Share with class." }
      ]
    }
  ],
  legend: {
    build: "SOS blinker + button-controlled LED in mBlock",
    concept: "IF → THEN is how every robot thinks",
    observe: "Who invents their own conditions beyond the brief?"
  }
};

const week4Data = {
  monthTitle: "Month 1 — Explore & Build",
  monthDescription: "Students touch hardware for the first time. No theory dumps, no slide decks — pure hands-on exploration. Electricity, circuits, LEDs, buttons, buzzers. mBlock is introduced in Week 3 as a superpower, not a subject. Every class ends with something that works.",
  tags: ["Weeks 1-4", "12 classes · 24 hours", "Arduino basics", "LEDs, sensors, buzzers", "mBlock intro Week 3"],
  showMonthHeader: false,
  weekNumber: "WEEK 4",
  weekTitle: "Light Sensors — Robot Eyes + Month 1 Mini Showcase",
  weekSubtitle: "First real sensor. Automatic night light. Students design their own system, then present it.",
  mainBuild: "Automatic night light + student-designed smart system",
  classes: [
    {
      id: 10, title: "LDR Light Sensor", duration: "2 hours",
      segments: [
        { label: "EXPLORE", time: "20 MIN", content: "Connect LDR. Cover with hand — number rises on screen. Move to window — drops. Walk around school recording values in different rooms." },
        { label: "BUILD", time: "90 MIN", content: "mBlock: IF light_value > 500 → LED ON. Automatic night light. Students set their own threshold. 'This is exactly how street lights on Shahrah-e-Faisal work.'" },
        { label: "COMPARE", time: "10 MIN", content: "Best threshold for a classroom? For a bedroom? Students compare values." }
      ]
    },
    {
      id: 11, title: "Design Your System", duration: "2 hours",
      segments: [
        { label: "FREE BUILD", time: "120 MIN", content: "Students combine any sensors and outputs from Month 1 to build something useful — for their home, school, or neighbourhood. No instructions. Instructor only asks: 'What problem are you solving?' This is the first key selection observation class." }
      ]
    },
    {
      id: 12, title: "Month 1 Mini Showcase", duration: "2 hours",
      segments: [
        { label: "PRESENTATIONS", time: "90 MIN", content: "Every student presents their best project — 2 minutes each. Class asks 1 question. Celebrate ALL projects including those that don't fully work. 'Explaining what went wrong shows the most learning.'" },
        { label: "REFLECTION", time: "30 MIN", content: "Students write on a card: What did you enjoy? What was hardest? What would you build next? Instructor keeps cards — first written selection notes." }
      ]
    }
  ],
  legend: {
    build: "Automatic night light + own invention",
    concept: "Sensors give robots automatic awareness",
    observe: "WHO brings ideas? Who debugs alone? First selection notes written after Class 12."
  }
};

function App() {
  return (
    <div className="min-h-screen bg-white">
      <TechnoKidsHero />
      <ProgramOverview />
      <AILearningPath />
      <StudentProjects />
      <SkillsTech />
      
      {/* Curriculum Weeks */}
      <CurriculumWeek weekData={week1Data} />
      <CurriculumWeek weekData={week2Data} />
      <CurriculumWeek weekData={week3Data} />
      <CurriculumWeek weekData={week4Data} />

      {/* Month 2 Start */}
      <Month2Header />
      
      <InstructorGuide />
      <FutureCareers />
      <ParentTestimonials />
      <Footer />
    </div>
  );
}

export default App;
