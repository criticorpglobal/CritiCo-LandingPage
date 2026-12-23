import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "preact/hooks";
import { projects, ProjectCard } from "./Projects";

const cases = projects;

export const CaseStudies = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % cases.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length);
  };

  const goTo = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-play — pauses on hover or keyboard focus and restarts after manual navigation
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(next, 9000);
    return () => clearInterval(timer);
  }, [isHovered, currentIndex]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <section className="py-16 bg-paper relative overflow-hidden">
      <div id="case" className="absolute -top-24"></div>
      <div className="container max-w-[1260px] mx-auto px-6">

        {/* Header */}
        <motion.div
          className="flex flex-row items-end justify-between gap-4 mb-10 px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="pre-title-line"></div>
              <div className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">CASE STUDIES</div>
            </div>
            <h2 className="text-4xl lg:text-[54px] font-medium tracking-tight heading-ink leading-[1.1] pb-1">
              Success Stories
            </h2>
            <p className="text-muted text-[16px] lg:text-[17px] leading-[1.6] max-w-2xl">
              Live products we have designed and built for real businesses.
            </p>
          </div>

          <div className="flex items-center gap-2 pb-1">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-line bg-white flex items-center justify-center transition-all hover:border-[#c7d7ec] hover:-translate-y-0.5 active:scale-95 group shadow-sm"
              aria-label="Previous project"
            >
              <ChevronLeft size={16} strokeWidth={1.5} className="text-muted group-hover:text-accent" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-line bg-white flex items-center justify-center transition-all hover:border-[#c7d7ec] hover:-translate-y-0.5 active:scale-95 group shadow-sm"
              aria-label="Next project"
            >
              <ChevronRight size={16} strokeWidth={1.5} className="text-muted group-hover:text-accent" />
            </button>
          </div>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative grid "
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={() => setIsHovered(false)}
        >
          {cases.map((c, i) => (
            <div key={c.name} className="[grid-area:1/1] invisible pointer-events-none px-4" aria-hidden="true">
              <ProjectCard p={c} index={i} total={cases.length} sizer />
            </div>
          ))}
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="[grid-area:1/1] w-full h-full px-4"
            >
              <ProjectCard p={cases[currentIndex]} index={currentIndex} total={cases.length} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot Navigation */}
        <div className="flex justify-center items-center gap-0 mt-8 px-4">
          {cases.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Show ${cases[i].name}`}
              className="w-11 h-11 flex items-center justify-center group"
              aria-current={i === currentIndex ? "true" : undefined}
            >
              <span className={`h-[3px] rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 bg-accent' : 'w-3 bg-[#cfd6e0] group-hover:bg-[#aab5c4]'}`} />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
