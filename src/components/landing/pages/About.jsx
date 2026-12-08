import React from "react";
import { motion } from "framer-motion";
import { FaArrowDown, FaArrowRight } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function About() {
  return (
    <div className="overflow-hidden bg-[#f4f0e7] text-[#181715]">
      <section className="relative min-h-[88vh] flex items-center px-6 sm:px-10 lg:px-16 py-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-[8%] bottom-[10%] w-32 h-px bg-[#b08a52]/60" />
          <div className="absolute left-[8%] bottom-[10%] w-px h-20 bg-[#b08a52]/30" />
        </div>

        <div className="relative max-w-7xl mx-auto w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-5xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-px bg-[#a92129]" />
              <span className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold">
                About
              </span>
            </div>
            <h1 className="font-serif text-[4rem] sm:text-[5.5rem] lg:text-[8rem] leading-[0.82] tracking-[-0.04em]">
              More than
              <br />
              <span className="text-[#a92129] italic">training.</span>
            </h1>
            <div className="mt-10 max-w-2xl">
              <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#181715]/70">
                We believe karate is not simply about learning how to fight. It
                is a journey of discipline, awareness, respect and continuous
                personal growth.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute right-0 bottom-0 hidden lg:flex flex-col items-center gap-4"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#181715]/50 [writing-mode:vertical-rl]">
              Discover our way
            </span>
            <FaArrowDown className="text-[#a92129] text-sm" />
          </motion.div>
        </div>
      </section>

      <section className="relative px-6 sm:px-10 lg:px-16 py-24 lg:py-32 bg-[#e9e2d5]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-16 lg:gap-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeLeft}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#a92129] font-semibold">
              Who We Are
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mt-5">
              A place to
              <br />
              <span className="italic">grow.</span>
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeRight}
            className="space-y-7 text-[#181715]/75 text-base sm:text-lg leading-8"
          >
            <p>
              Our dojo is built around a simple idea: the practice of karate
              should make you stronger both inside and outside the training
              space.
            </p>
            <p>
              Through structured practice, students develop physical ability,
              concentration, coordination and control while learning values that
              remain important long after training ends.
            </p>
            <p>
              We create an environment where beginners can take their first
              steps with confidence and experienced practitioners can continue
              challenging themselves. Every student has a different starting
              point, but the path is built on the same foundations: consistency,
              respect and effort.
            </p>
            <div className="pt-5 flex items-center gap-4">
              <span className="w-10 h-px bg-[#a92129]" />
              <span className="font-serif italic text-xl text-[#181715]">
                The practice shapes the practitioner.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative px-6 sm:px-10 lg:px-16 py-24 lg:py-32 bg-[#f4f0e7]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#a92129] font-semibold">
              What We Offer
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mt-5">
              Training with
              <br />
              <span className="italic">purpose.</span>
            </h2>
          </motion.div>
          <div className="mt-20 border-t border-[#181715]/15">
            {[
              {
                number: "01",
                title: "Fundamentals",
                text: "We build strong foundations through disciplined practice of stance, movement, technique, balance and control.",
              },
              {
                number: "02",
                title: "Forms & Practice",
                text: "Students develop precision, rhythm, focus and body awareness through structured forms and repeated practice.",
              },
              {
                number: "03",
                title: "Partner Training",
                text: "Controlled partner work develops timing, distance, awareness and the ability to apply technique with responsibility.",
              },
              {
                number: "04",
                title: "Character Development",
                text: "Training extends beyond physical ability, encouraging discipline, confidence, humility, patience and respect.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={index % 2 === 0 ? fadeLeft : fadeRight}
                className="grid md:grid-cols-[90px_0.8fr_1.2fr] gap-6 md:gap-12 py-10 border-b border-[#181715]/15"
              >
                <span className="font-serif text-lg text-[#a92129]">
                  {item.number}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl">
                  {item.title}
                </h3>
                <p className="text-[#181715]/65 leading-7 max-w-xl">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 sm:px-10 lg:px-16 py-24 lg:py-32 bg-[#181715] text-[#f4f0e7]">
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 lg:gap-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeLeft}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#b08a52] font-semibold">
              Our Mission
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mt-6">
              Build strength
              <br />
              <span className="italic text-[#b08a52]">with character.</span>
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeRight}
            className="flex items-center"
          >
            <p className="text-xl sm:text-2xl leading-relaxed text-[#f4f0e7]/70 max-w-xl">
              Our mission is to provide meaningful martial arts training that
              develops capable, disciplined and respectful individuals. We aim
              to make every session purposeful, every challenge valuable and
              every step forward worth earning.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative px-6 sm:px-10 lg:px-16 py-24 lg:py-32 bg-[#e9e2d5]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeLeft}
            className="order-2 lg:order-1"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#a92129] font-semibold">
              Our Vision
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mt-6">
              A stronger
              <br />
              <span className="italic">community.</span>
            </h2>
            <p className="mt-10 text-lg leading-8 text-[#181715]/65 max-w-2xl">
              We envision a dojo where martial arts becomes a lifelong practice
              rather than a short-term activity. A place where people of
              different ages and experience levels can learn, improve and grow
              together.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeRight}
            className="order-1 lg:order-2 flex items-center justify-center"
          >
            <div className="relative w-full max-w-sm aspect-square border border-[#b08a52]/50 p-5">
              <div className="w-full h-full border border-[#a92129]/25 flex flex-col items-center justify-center">
                <span className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold">
                  Our Philosophy
                </span>
                <div className="w-14 h-px bg-[#a92129] my-7" />
                <h3 className="font-serif text-5xl sm:text-6xl text-center leading-[0.9]">
                  Discipline
                  <br />
                  <span className="italic text-[#a92129]">in motion.</span>
                </h3>
                <p className="mt-7 text-xs tracking-[0.2em] uppercase text-[#181715]/45">
                  Mind · Body · Spirit
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative px-6 sm:px-10 lg:px-16 py-24 lg:py-32 bg-[#f4f0e7]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#a92129] font-semibold">
              What We Stand For
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mt-6">
              The values behind
              <br />
              <span className="italic">the practice.</span>
            </h2>
          </motion.div>
          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              [
                "Respect",
                "For teachers, training partners, opponents and ourselves.",
              ],
              [
                "Discipline",
                "Showing up, putting in the work and continuing when progress feels slow.",
              ],
              [
                "Control",
                "Developing strength with awareness, responsibility and restraint.",
              ],
              [
                "Growth",
                "Understanding that improvement comes through patience and consistent effort.",
              ],
            ].map(([title, text], index) => (
              <motion.div
                key={title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ delay: index * 0.08 }}
                className="border-t border-[#181715]/20 pt-6"
              >
                <span className="font-serif text-2xl text-[#a92129]">
                  0{index + 1}
                </span>
                <h3 className="font-serif text-3xl mt-5">{title}</h3>
                <p className="mt-4 text-[#181715]/60 leading-7">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 sm:px-10 lg:px-16 py-28 lg:py-40 bg-[#a92129] text-[#f4f0e7]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUp}
          className="relative max-w-5xl mx-auto text-center"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#f4f0e7]/70">
            The journey continues
          </p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-8xl leading-[0.88] mt-8">
            Train with purpose.
            <br />
            <span className="italic">Live with discipline.</span>
          </h2>
          <div className="mt-10 flex justify-center">
            <div className="flex items-center gap-3 text-sm tracking-[0.2em] uppercase">
              <span>One step at a time</span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
