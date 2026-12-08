import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowDown, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeSlow = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 1.4,
      ease: "easeOut",
    },
  },
};

const SectionLink = ({ to, children, dark = false }) => (
  <Link
    to={to}
    className={`group inline-flex items-center gap-4 mt-9 text-xs sm:text-sm font-semibold tracking-wide ${
      dark ? "text-white" : "text-[#181715]"
    }`}
  >
    <span className="relative">
      {children}
      <span
        className={`absolute left-0 -bottom-2 w-full h-px origin-left scale-x-40 group-hover:scale-x-100 transition-transform duration-500 ${
          dark ? "bg-[#b08a52]" : "bg-[#a92129]"
        }`}
      />
    </span>
    <span
      className={`w-9 h-9 rounded-full border flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300 ${
        dark ? "border-white/20" : "border-black/15"
      }`}
    >
      <FaArrowRight
        className={`text-[10px] ${dark ? "text-[#b08a52]" : "text-[#a92129]"}`}
      />
    </span>
  </Link>
);

export default function Home() {
  const { scrollYProgress } = useScroll();

  const heroImageY = useTransform(scrollYProgress, [0, 0.25], ["0%", "18%"]);

  const heroTextY = useTransform(scrollYProgress, [0, 0.2], ["0%", "-12%"]);

  const brushX = useTransform(scrollYProgress, [0, 1], ["-20%", "80%"]);

  const redCircleY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);

  return (
    <main className="bg-[#f4f0e7] text-[#181715] overflow-hidden">
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <motion.div
          style={{ y: heroImageY }}
          className="absolute inset-[-8%] z-0"
        >
          <img
            src="/picture1.jpg"
            alt="Karate"
            className="w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#f4f0e7]/35" />

          <div className="absolute inset-0 bg-linear-to-r from-[#f4f0e7]/90 via-[#f4f0e7]/45 to-transparent" />
        </motion.div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-[8%] top-[18%] w-px h-[38%] bg-black/10" />
          <div className="absolute left-[8%] top-[18%] h-px w-[18%] bg-black/10" />
          <div className="absolute right-[9%] bottom-[13%] w-[22%] h-px bg-black/10" />
          <div className="absolute right-[9%] bottom-[13%] w-px h-[18%] bg-black/10" />
        </div>
        <motion.div
          style={{ y: redCircleY }}
          className="absolute right-[7%] top-[17%] w-36 h-36 sm:w-52 sm:h-52 lg:w-72 lg:h-72 rounded-full bg-[#a92129]/90 mix-blend-multiply"
        />
        <div className="absolute right-[9%] top-[14%] hidden md:block">
          <p
            className="text-[11px] tracking-[0.45em] text-black"
            style={{ writingMode: "vertical-rl" }}
          >
            KARATE · DISCIPLINE · CHARACTER
          </p>
        </div>
        <motion.div
          style={{ y: heroTextY }}
          className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-28"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-5xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-9 h-px bg-[#a92129]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-black/50">
                The Way of Karate
              </span>
            </div>
            <h1 className="font-serif text-[4rem] sm:text-6xl md:text-7xl lg:text-[7.2rem] xl:text-[8rem] leading-[0.84] tracking-tighter max-w-4xl">
              Strength is
              <span className="block">
                <span className="text-[#a92129]">earned.</span>
              </span>
              <span className="block">Character is built.</span>
            </h1>
            <div className="mt-10 flex flex-col sm:flex-row sm:items-end gap-8">
              <p className="max-w-lg text-sm sm:text-base text-black/55 leading-8">
                A karate institution built around disciplined practice, respect
                and continuous growth. More than learning techniques, we develop
                the mindset behind them.
              </p>
              <div className="hidden sm:flex items-center gap-4 pb-1">
                <span className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center">
                  <FaArrowDown className="text-xs text-[#a92129]" />
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-black/80">
                  Scroll to explore
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="absolute bottom-0 left-0 w-full origin-left"
        >
          <div className="h-px bg-black/15" />
        </motion.div>
      </section>

      <section className="relative min-h-[75vh] flex items-center py-24 sm:py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute left-[5%] top-[12%] font-serif text-[180px] sm:text-[260px] text-black/2.5 leading-none">
            剛
          </span>
          <motion.div
            style={{ x: brushX }}
            className="absolute left-[-20%] bottom-[17%] w-[140%] h-0.5 bg-[#b08a52]/30 rotate-2"
          />
          <motion.div
            style={{ x: brushX }}
            className="absolute left-[-15%] bottom-[19%] w-[120%] h-px bg-black/10 rotate-1"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeSlow}
            className="max-w-6xl mx-auto text-center"
          >
            <p className="text-[10px] sm:text-xs tracking-[0.4em] uppercase text-black/40 mb-9">
              The Philosophy
            </p>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] leading-[0.92] tracking-[-0.04em]">
              <span className="block">Train the body.</span>
              <span className="block text-[#a92129]">Calm the mind.</span>
              <span className="block">Strengthen the character.</span>
            </h2>
            <div className="mx-auto mt-10 max-w-xl">
              <p className="text-sm sm:text-base text-black/50 leading-8">
                The practice of karate reaches beyond the dojo. Repetition
                creates discipline, discipline creates control, and control
                creates confidence.
              </p>
            </div>
            <SectionLink to="/about">Explore Our Philosophy</SectionLink>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24 lg:py-32 bg-[#a92129] overflow-hidden">
        <div className="absolute right-20 top-20 text-[250px] sm:text-[380px] font-serif text-white/[0.035] leading-none">
          柔
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-24 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="relative"
            >
              <div className="relative aspect-4/5 sm:aspect-5/4 lg:aspect-4/5 overflow-hidden">
                <motion.img
                  initial={{ scale: 1.12 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  src="/picture2.jpg"
                  alt="Karate training"
                  className="w-full h-full object-cover grayscale-10"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-5 left-5 sm:left-7">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-white/80">
                    Discipline in motion
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-5 sm:-right-8 w-28 h-28 sm:w-36 sm:h-36 border-r-2 border-b-2 border-white/70" />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-4 mb-7">
                <span className="text-[10px] tracking-[0.35em] uppercase text-white/60">
                  Beyond technique
                </span>
                <span className="w-14 h-px bg-[#b08a52]" />
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] text-white">
                Every movement
                <span className="block text-[#f4f0e7]">has a purpose.</span>
              </h2>
              <div className="mt-8 space-y-5 max-w-lg">
                <p className="text-white/75 leading-8">
                  Karate begins with learning how to move, but its deeper
                  purpose is learning how to respond — with awareness, patience
                  and control.
                </p>
                <p className="text-white/75 leading-8">
                  Through consistent training, students develop physical ability
                  alongside qualities that shape everyday life.
                </p>
              </div>
              <div className="mt-10 flex items-center gap-5">
                <span className="font-serif text-4xl text-[#b08a52]">一</span>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] font-semibold text-white">
                    One practice
                  </p>
                  <p className="text-sm text-white/60 mt-1">
                    A continuous journey of improvement.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-28 lg:py-36 bg-[#f4f0e7] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-200 max-h-200 rounded-full border border-black/[0.035]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[52vw] h-[52vw] max-w-150 max-h-150 rounded-full border border-[#a92129]/5" />
        </div>
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeSlow}
          >
            <span className="font-serif text-6xl sm:text-7xl text-[#b08a52]">
              流
            </span>
            <p className="mt-5 text-[10px] sm:text-xs tracking-[0.4em] uppercase text-black/35">
              The Journey
            </p>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-[-0.04em] mt-8">
              There is no
              <span className="text-[#a92129]"> final form.</span>
            </h2>
            <div className="w-20 h-px bg-[#b08a52] mx-auto mt-9" />
            <p className="max-w-2xl mx-auto mt-8 text-sm sm:text-base text-black/50 leading-8">
              Karate is a lifelong practice. There is always another movement to
              refine, another lesson to learn and another level of discipline to
              discover.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative min-h-[65vh] flex items-center overflow-hidden bg-[#181715] text-white">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 0.35, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0"
        >
          <img
            src="/picture3.jpg"
            alt="Dojo atmosphere"
            className="w-full h-full object-cover grayscale"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-r from-[#181715] via-[#181715]/85 to-[#181715]/30" />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute right-[8%] top-[15%] text-[180px] sm:text-[280px] font-serif text-white/[0.035] leading-none"
        >
          手
        </motion.div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-9 h-px bg-[#b08a52]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-white/45">
                Our Belief
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] leading-[0.88] tracking-[-0.04em]">
              Fall.
              <span className="text-[#c12a32]"> Rise.</span>
              <span className="block">Continue.</span>
            </h2>
            <p className="mt-8 max-w-xl text-sm sm:text-base text-white/50 leading-8">
              The value of karate is not measured by how quickly you master it,
              but by the discipline to return and practice again.
            </p>
            <SectionLink to="/about" dark>
              Discover Our Institution
            </SectionLink>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-5 sm:left-8 lg:left-12 text-white/30 text-[9px] tracking-[0.3em] uppercase">
          Karate · Respect · Discipline
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#f4f0e7]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[10px] sm:text-xs tracking-[0.4em] uppercase text-black/35">
              The beginning
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-6 leading-tight">
              Begin with the
              <span className="text-[#a92129]"> first step.</span>
            </h2>
            <div className="flex justify-center items-center gap-4 mt-8">
              <span className="w-16 h-px bg-black/15" />
              <span className="w-2 h-2 bg-[#b08a52] rotate-45" />
              <span className="w-16 h-px bg-black/15" />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
