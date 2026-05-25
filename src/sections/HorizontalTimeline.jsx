import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MessageSquare, Heart, Phone, ShieldAlert, HeartHandshake, Mail } from 'lucide-react';
import { CONFIG } from '../config';

export default function HorizontalTimeline() {
  const containerRef = useRef(null);
  
  // Track scrolling within this section to drive the horizontal track translation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Moves the timeline container from right to left
  // We have 6 cards, translating to roughly -68% offset on full scroll
  const xTranslation = useTransform(scrollYProgress, [0.08, 0.9], ["0%", "-65%"]);
  
  // Animate the line expansion
  const lineScaleX = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);

  const { title, events, quote } = CONFIG.timeline;

  // Custom SVG icon component selector for each event
  const renderEventIcon = (id) => {
    const iconClass = "w-6 h-6 text-rose-500 fill-rose-500/10 drop-shadow-[0_0_4px_#e30b5d]";
    switch (id) {
      case 1: // First Talk
        return <MessageSquare className={iconClass} />;
      case 2: // First Saptiya
        return (
          <div className="relative">
            <Heart className={iconClass} />
            <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-rose-500">S</span>
          </div>
        );
      case 3: // First Call
        return <Phone className={iconClass} />;
      case 4: // First Fight
        return <ShieldAlert className="w-6 h-6 text-rose-400 drop-shadow-[0_0_4px_#ef4444]" />;
      case 5: // First Comfort
        return <HeartHandshake className={iconClass} />;
      case 6: // First I Miss You
        return <Mail className={iconClass} />;
      default:
        return <Heart className={iconClass} />;
    }
  };

  return (
    <div ref={containerRef} className="relative h-[250vh] w-full bg-luxury-black">
      {/* Sticky full-viewport frame */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden z-10">

        {/* Ambient Blurred Background Lights */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[20%] left-[10%] w-[120px] h-[120px] bg-rose-900/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-[20%] right-[15%] w-[180px] h-[180px] bg-red-950/15 rounded-full blur-[100px]" />
          <div className="absolute top-[60%] left-[50%] w-[150px] h-[150px] bg-amber-950/5 rounded-full blur-[90px]" />
        </div>

        {/* Header Title Section */}
        <div className="relative px-6 sm:px-16 pt-8 pb-4 text-center sm:text-left z-20">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-zinc-100 text-glow-red font-bold inline-block"
          >
            {title}
          </motion.h2>
        </div>

        {/* Main Scrolling Track Area */}
        <div className="relative flex-1 flex items-center">
          
          {/* Main glowing red horizontal line (filament) */}
          <motion.div 
            style={{ scaleX: lineScaleX, originX: 0 }}
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-rose-950 via-rose-500 to-rose-950 opacity-60 z-10 shadow-[0_0_8px_#e30b5d]"
          />

          {/* Sliding container track */}
          <motion.div 
            style={{ x: xTranslation }}
            className="flex gap-12 sm:gap-20 px-8 sm:px-24 py-16 items-center z-20"
          >
            {events.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 50, rotate: idx % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02, rotate: idx % 2 === 0 ? -1 : 1 }}
                className="relative flex-shrink-0 w-[240px] sm:w-[285px] bg-zinc-950/80 rounded-lg p-4 border border-rose-500/10 box-glow-red polaroid-thread flex flex-col items-center glass-panel select-none hover:border-rose-500/30 transition-all duration-300"
              >
                {/* Glowing target node connecting hanger to the wire */}
                <div className="absolute top-[-29px] left-50% transform translate-x-[-50%] w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_6px_#e30b5d]" />

                {/* Decorative Polaroid frame slot */}
                <div className="w-full aspect-[4/3] bg-zinc-900 rounded flex items-center justify-center p-3 relative overflow-hidden border border-zinc-800">
                  <div className="absolute inset-0 bg-radial-gradient from-rose-950/5 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Styled Event Icon inside picture slot */}
                  <div className="p-4 rounded-full bg-zinc-950 border border-rose-500/10 shadow-[inset_0_0_10px_rgba(227,11,93,0.05)]">
                    {renderEventIcon(event.id)}
                  </div>
                </div>

                {/* Card copy */}
                <div className="w-full pt-4 flex flex-col items-center text-center">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-rose-400 font-bold">
                    {event.date}
                  </span>
                  
                  <h3 className="font-serif text-lg font-bold text-zinc-100 mt-1 select-none">
                    {event.title}
                  </h3>
                  
                  <p className="font-sans text-xs text-zinc-400 mt-2 select-none line-clamp-3 leading-relaxed">
                    {event.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Floating handwritten closing quote */}
        <div className="relative text-center px-6 pb-12 z-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.95 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="font-cursive text-3xl sm:text-4xl text-rose-300 text-glow-red"
          >
            "{quote}"
          </motion.p>
        </div>

      </div>
    </div>
  );
}
