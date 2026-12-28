
import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import {
  FaGraduationCap,
  FaBook,
  FaSchool,
  FaCalendarAlt,
  FaChartLine,
  FaCheckCircle
} from 'react-icons/fa';

import {
  FiTarget,
  FiAward,
  FiClock
} from 'react-icons/fi';

const Education = () => {

  const controls = useAnimation();

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const educationData = [
    {
      title: "Bachelor's Degree",
      subtitle: "BSc (Hons) in IT Specializing Information Technology",
      institution: "Sri Lanka Institute of Information Technology (SLIIT)",
      period: "2023 – Present",
      icon: FaGraduationCap,
      status: "In Progress",
      cgpa: "3.78",
      achievements: [
        "Maintained a CGPA of 3.78 out of 4.00",
        "MERN Stack, Java & Spring Boot Development",
        "Focus on Software Architecture & Problem Solving"
      ]
    },
    {
      title: "Secondary Education",
      subtitle: "GCE Advanced Level – Commerce Stream",
      institution: "Gnanodaya National College Kalutara",
      period: "2020 – 2022",
      icon: FaBook,
      status: "Completed",
      achievements: [
        "Subjects: Accounting, Business Management, Economics",
        "High proficiency in Financial Mathematics"
      ]
    },
    {
      title: "GCE Ordinary Level",
      subtitle: "GCE Ordinary Level",
      institution: "Gnanodaya National College Kalutara",
      period: "2019",
      icon: FaSchool,
      status: "Completed",
      achievements: [
        "Excellent results in ICT and Mathematics",
        "Early foundation in computational thinking"
      ]
    }
  ];

  // Animation Variants

  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: {
      y: 30,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (

    <section
      id="education"
      ref={ref}
      className="
        relative overflow-hidden
        bg-[#09090f] text-white
        py-16 sm:py-20 lg:py-28
      "
    >

      {/* Background Effects */}

      <div
        className="
          absolute inset-0
          pointer-events-none overflow-hidden
        "
        aria-hidden="true"
      >

        {/* Subtle Grid */}

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(#ffffff 1px, transparent 1px),
              linear-gradient(90deg, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: '65px 65px'
          }}
        />

        {/* Violet Glow */}

        <div
          className="
            absolute -top-32 left-1/4
            w-80 h-80 lg:w-[450px] lg:h-[450px]
            bg-violet-600/10
            rounded-full blur-[140px]
          "
        />

        {/* Indigo Glow */}

        <div
          className="
            absolute -bottom-32 right-0
            w-80 h-80 lg:w-[450px] lg:h-[450px]
            bg-indigo-600/10
            rounded-full blur-[140px]
          "
        />

      </div>

      {/* Main Container */}

      <div
        className="
          relative z-10
          max-w-7xl mx-auto
          px-6 sm:px-10 lg:px-16
        "
      >

        {/* Section Header */}

        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="
            text-center
            mb-12 sm:mb-16 lg:mb-20
          "
        >

          {/* Section Label */}

          <motion.div
            variants={itemVariants}
            className="
              inline-flex items-center
              gap-3 mb-5
            "
          >

            <span
              className="
                w-8 h-[2px]
                bg-gradient-to-r
                from-violet-400 to-indigo-400
              "
            />

            <span
              className="
                text-violet-400
                text-xs sm:text-sm
                font-medium uppercase
                tracking-[0.25em]
              "
            >
              Academic Background
            </span>

            <span
              className="
                w-8 h-[2px]
                bg-gradient-to-r
                from-indigo-400 to-violet-400
              "
            />

          </motion.div>

          {/* Section Title */}

          <motion.h2
            variants={itemVariants}
            className="
              text-3xl sm:text-4xl
              md:text-5xl lg:text-6xl
              font-bold tracking-tight
              text-zinc-100 mb-5
            "
          >

            Education{' '}

            <span
              className="
                text-transparent bg-clip-text
                bg-gradient-to-r
                from-violet-300
                via-violet-400
                to-indigo-400
              "
            >
              Journey.
            </span>

          </motion.h2>

          {/* Description */}

          <motion.p
            variants={itemVariants}
            className="
              max-w-2xl mx-auto
              text-sm sm:text-base lg:text-lg
              text-zinc-400 leading-relaxed
            "
          >
            A chronological look at my academic foundations
            and educational achievements.
          </motion.p>

        </motion.div>

        {/* Education Cards */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="
            grid grid-cols-1
            md:grid-cols-2 lg:grid-cols-3
            gap-5 sm:gap-6 lg:gap-8
          "
        >

          {educationData.map((edu, index) => (

            <motion.article
              key={edu.title}
              variants={itemVariants}
              whileHover={{ y: -7 }}
              className={`
                group relative h-full
                rounded-3xl
                border transition-all duration-500

                ${edu.cgpa
                  ? `
                    border-violet-500/30
                    hover:border-violet-400/60
                  `
                  : `
                    border-white/10
                    hover:border-violet-400/30
                  `
                }
              `}
            >

              {/* Card Hover Glow */}

              <div
                className="
                  absolute -inset-px rounded-3xl
                  bg-gradient-to-br
                  from-violet-500/10
                  to-indigo-500/5
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500
                  pointer-events-none
                "
              />

              {/* Card Content */}

              <div
                className="
                  relative h-full flex flex-col
                  rounded-3xl
                  bg-[#151520]
                  p-6 sm:p-7 lg:p-8
                  shadow-xl shadow-black/20
                "
              >

                {/* Top Icon and Date */}

                <div
                  className="
                    flex items-start justify-between
                    gap-3 mb-7
                  "
                >

                  {/* Education Icon */}

                  <motion.div
                    whileHover={{
                      scale: 1.08,
                      rotate: 5
                    }}
                    className="
                      w-14 h-14 sm:w-16 sm:h-16
                      flex items-center justify-center
                      rounded-2xl
                      bg-violet-500/10
                      border border-violet-400/20
                      flex-shrink-0
                    "
                  >

                    <edu.icon
                      className="
                        text-2xl sm:text-3xl
                        text-violet-400
                      "
                    />

                  </motion.div>

                  {/* Period */}

                  <div
                    className="
                      inline-flex items-center gap-2
                      px-3 py-2
                      rounded-lg
                      bg-white/[0.03]
                      border border-white/[0.06]
                    "
                  >

                    <FaCalendarAlt
                      className="
                        text-violet-400 text-xs
                        shrink-0
                      "
                    />

                    <span
                      className="
                        text-xs font-medium
                        text-zinc-400
                      "
                    >
                      {edu.period}
                    </span>

                  </div>

                </div>

                {/* Education Information */}

                <div className="space-y-3">

                  <h3
                    className="
                      text-xl sm:text-2xl
                      font-bold tracking-tight
                      text-zinc-100
                      group-hover:text-violet-300
                      transition-colors duration-300
                    "
                  >
                    {edu.title}
                  </h3>

                  <p
                    className="
                      text-sm font-medium
                      text-violet-300
                      leading-relaxed
                    "
                  >
                    {edu.subtitle}
                  </p>

                  <p
                    className="
                      text-sm sm:text-base
                      text-zinc-400
                      leading-relaxed
                    "
                  >
                    {edu.institution}
                  </p>

                </div>

                {/* CGPA Highlight Card */}

                {edu.cgpa && (

                  <div
                    className="
                      relative overflow-hidden
                      mt-6 p-4 sm:p-5
                      rounded-2xl
                      bg-gradient-to-br
                      from-violet-500/10
                      to-indigo-500/5
                      border border-violet-400/20
                    "
                  >

                    <div
                      className="
                        absolute -top-8 -right-8
                        w-24 h-24
                        bg-violet-500/15
                        rounded-full blur-2xl
                        pointer-events-none
                      "
                    />

                    <div
                      className="
                        relative flex items-center
                        gap-4
                      "
                    >

                      <div
                        className="
                          w-11 h-11
                          flex items-center justify-center
                          rounded-xl
                          bg-violet-500/15
                          flex-shrink-0
                        "
                      >

                        <FaChartLine
                          className="
                            text-violet-400
                            text-xl
                          "
                        />

                      </div>

                      <div>

                        <p
                          className="
                            text-[10px] sm:text-xs
                            uppercase tracking-widest
                            text-violet-300
                            font-medium mb-1
                          "
                        >
                          Current CGPA
                        </p>

                        <p
                          className="
                            text-2xl sm:text-3xl
                            font-bold text-zinc-100
                          "
                        >

                          {edu.cgpa}

                          <span
                            className="
                              ml-1 text-sm
                              font-medium text-zinc-500
                            "
                          >
                            / 4.00
                          </span>

                        </p>

                      </div>

                    </div>

                    {/* CGPA Progress Bar */}

                    <div
                      className="
                        mt-4 h-1.5
                        bg-white/10 rounded-full
                        overflow-hidden
                      "
                    >

                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: inView
                            ? `${(Number(edu.cgpa) / 4) * 100}%`
                            : 0
                        }}
                        transition={{
                          duration: 1.5,
                          delay: 0.5,
                          ease: 'easeOut'
                        }}
                        className="
                          h-full rounded-full
                          bg-gradient-to-r
                          from-violet-500 to-indigo-400
                        "
                      />

                    </div>

                  </div>

                )}

                {/* Achievements */}

                <div className="mt-6 mb-7">

                  <p
                    className="
                      text-[10px] sm:text-xs
                      uppercase tracking-widest
                      text-zinc-500
                      font-semibold mb-4
                    "
                  >
                    Key Achievements
                  </p>

                  <ul className="space-y-3">

                    {edu.achievements.map((item, i) => (

                      <li
                        key={i}
                        className="
                          flex items-start gap-3
                          text-sm text-zinc-400
                          leading-relaxed
                        "
                      >

                        <FaCheckCircle
                          className="
                            text-violet-400
                            text-sm mt-1
                            flex-shrink-0
                          "
                        />

                        <span>{item}</span>

                      </li>

                    ))}

                  </ul>

                </div>

                {/* Footer Status */}

                <div
                  className="
                    mt-auto pt-5
                    border-t border-white/[0.07]
                    flex items-center justify-between
                  "
                >

                  <div
                    className={`
                      inline-flex items-center gap-2
                      px-3 py-1.5 rounded-full
                      text-[10px] sm:text-xs
                      font-semibold

                      ${edu.status === 'In Progress'
                        ? `
                          bg-violet-500/10
                          text-violet-300
                          border border-violet-400/20
                        `
                        : `
                          bg-white/[0.04]
                          text-zinc-400
                          border border-white/10
                        `
                      }
                    `}
                  >

                    {edu.status === 'In Progress' ? (

                      <FiClock className="text-xs" />

                    ) : (

                      <FaCheckCircle className="text-xs" />

                    )}

                    {edu.status}

                  </div>

                  <FiAward
                    className="
                      text-xl text-zinc-600
                      group-hover:text-violet-400
                      transition-colors duration-300
                    "
                  />

                </div>

              </div>

            </motion.article>

          ))}

        </motion.div>

        {/* Continuous Learning Section */}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={controls}
          className="
            mt-12 sm:mt-16 lg:mt-20
            flex justify-center
          "
        >

          <div
            className="
              group relative
              w-full max-w-2xl
              px-5 sm:px-7 py-5
              rounded-2xl
              bg-[#151520]
              border border-white/10
              hover:border-violet-400/30
              transition-all duration-300
            "
          >

            <div
              className="
                flex items-center
                justify-center gap-4
              "
            >

              {/* Target Icon */}

              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: 10
                }}
                className="
                  w-11 h-11 sm:w-12 sm:h-12
                  rounded-xl
                  bg-violet-500/10
                  border border-violet-400/15
                  flex items-center justify-center
                  flex-shrink-0
                "
              >

                <FiTarget
                  className="
                    text-violet-400
                    text-xl
                  "
                />

              </motion.div>

              {/* Quote */}

              <p
                className="
                  text-sm sm:text-base
                  text-zinc-400 leading-relaxed
                "
              >

                Focused on{' '}

                <span
                  className="
                    text-violet-300
                    font-semibold
                  "
                >
                  Continuous Learning
                </span>

                {' '}& Self-Development

              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>

  );

};

export default Education;
