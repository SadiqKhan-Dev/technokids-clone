const Month2Header = () => (
  <div className="px-8 md:px-16 lg:px-24 py-10">
    <div className="rounded-3xl bg-[#4c1d95] p-8 text-white shadow-lg">
      <div className="flex items-start gap-4">
        <span className="text-3xl">🏎️</span>
        <div>
          <h2 className="text-2xl font-bold">Month 2 — Move & Sense</h2>
          <p className="mt-3 text-sm leading-relaxed opacity-90 max-w-4xl">
            Students add motors and wheels. Their mBlock code now physically moves something across the room. 
            The emotional peak of Phase 1. The line follower in Week 8 is the "wow" milestone — 
            the moment many students decide they want to become engineers.
          </p>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {["Weeks 5-8", "12 classes · 24 hours", "DC motors + servo", "Ultrasonic & IR sensors", "Robot car chassis", "Line follower"].map((tag, i) => (
          <span key={i} className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-medium uppercase">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default Month2Header;