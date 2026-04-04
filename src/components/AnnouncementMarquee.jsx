import React from 'react';

const AnnouncementMarquee = () => {
  const announcements = [
    "🎉 New Batch Starting April 2026 - Limited Seats Available!",
    "🏆 200+ Students Successfully Trained in Robotics & AI",
    "📍 Location: Saylani Mass IT Training, Karachi",
    "👦👧 Ages 7-14 Welcome - No Prior Experience Needed",
    "🤖 Learn Arduino, mBlock, Sensors & Real Robot Building",
    "⭐ 95% Parent Satisfaction Rate - Join the Community!"
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-3">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...announcements, ...announcements].map((text, index) => (
          <span
            key={index}
            className="inline-block mx-8 text-sm font-semibold text-white"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementMarquee;
