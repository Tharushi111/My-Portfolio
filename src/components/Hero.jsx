
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import myPhoto from '../assets/myPhoto.jpeg';
import myCV from '../assets/Tharushi_CV.pdf';

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowUpRight,
  FiArrowDown,
  FiCode
} from 'react-icons/fi';

const Hero = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const fullTitle = "4th Year IT Undergraduate";
  const [displayedTitle, setDisplayedTitle] = useState('');

  // Typing animation
  useEffect(() => {
    if (!inView) return;

    let index = 0;

    const interval = setInterval(() => {
      index++;
      setDisplayedTitle(fullTitle.slice(0, index));

      if (index >= fullTitle.length) {
        clearInterval(interval);
      }
    }, 75);

    return () => clearInterval(interval);
  }, [inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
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
      opacity: 0,
      y: 25
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 0.94,
      x: 30
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const socialLinks = [
    {
      icon: FiGithub,
      label: 'GitHub',
      href: 'https://github.com/Tharushi111'
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tharushi-paranagama-a0b657355'
    },
    {
      icon: FiMail,
      label: 'Email',
      href: 'mailto:tharushiparanagama1@gmail.com'
    }
  ];

  return (
    <section
      id="home"
      ref={ref}
      className="
        relative min-h-screen flex items-center
        justify-center overflow-hidden
        bg-[#09090f] text-white
        pt-28 pb-24 lg:pt-24 lg:pb-24
      "
    >

      {/* Background Effects */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(#ffffff 1px, transparent 1px),
              linear-gradient(90deg, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: '65px 65px'
          }}
        />

        {/* Purple Glow */}
        <motion.div
          className="
            absolute -top-40 -right-32
            w-[500px] h-[500px]
            bg-violet-600/15 rounded-full
            blur-[140px]
          "
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Indigo Glow */}
        <motion.div
          className="
            absolute -bottom-40 -left-32
            w-[450px] h-[450px]
            bg-indigo-600/10 rounded-full
            blur-[140px]
          "
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Small Decorative Glow */}
        <div
          className="
            absolute top-1/2 left-1/2
            w-64 h-64 bg-purple-500/5
            rounded-full blur-[100px]
          "
        />
      </div>

      {/* Main Content */}
      <div
        className="
          relative z-10 w-full max-w-7xl
          mx-auto px-6 sm:px-10 lg:px-16
        "
      >
        <div
          className="
            grid lg:grid-cols-12
            gap-12 lg:gap-16 items-center
          "
        >

          {/* Left Content */}
          <motion.div
            className="lg:col-span-7 order-2 lg:order-1"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >

            {/* Introduction Label */}
            <motion.div
              variants={itemVariants}
              className="
                inline-flex items-center gap-3
                mb-6
              "
            >
              <span
                className="
                  w-9 h-[2px]
                  bg-gradient-to-r
                  from-violet-400 to-indigo-400
                "
              />

              <span
                className="
                  text-violet-400 text-xs sm:text-sm
                  font-medium tracking-[0.25em]
                  uppercase
                "
              >
                Hello, I'm
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="
                text-5xl sm:text-6xl md:text-7xl
                xl:text-8xl font-bold
                tracking-tight leading-[1.08]
                mb-6
              "
            >
              <span className="block text-[#f8fafc]">
                Tharushi
              </span>

              <span
                className="
                  block mt-1 text-transparent
                  bg-clip-text bg-gradient-to-r
                  from-violet-300
                  via-violet-400
                  to-indigo-400
                "
              >
                Paranagama.
              </span>
            </motion.h1>

            {/* Animated Title */}
            <motion.div
              variants={itemVariants}
              className="
                flex items-center gap-3
                mb-6 min-h-[36px]
              "
            >
              <FiCode
                className="
                  text-violet-400 text-xl
                  sm:text-2xl shrink-0
                "
              />

              <div
                className="
                  text-base sm:text-xl lg:text-2xl
                  font-mono font-medium
                  text-violet-300
                "
              >
                {displayedTitle}

                <motion.span
                  className="
                    inline-block w-[2px]
                    h-5 sm:h-6 ml-1
                    bg-violet-400 align-middle
                  "
                  animate={{
                    opacity: [1, 0, 1]
                  }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity
                  }}
                />
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="
                max-w-xl text-base sm:text-lg
                lg:text-xl text-zinc-400
                leading-relaxed mb-9
              "
            >
              Passionate{' '}
              <span className="text-zinc-100 font-medium">
                Full Stack Developer
              </span>{' '}
              specializing in creating innovative digital
              solutions with modern web technologies.
              Currently pursuing BSc in Information
              Technology at{' '}
              <span className="text-violet-300 font-medium">
                SLIIT.
              </span>
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="
                flex flex-col sm:flex-row
                gap-4 mb-10
              "
            >

              {/* Download CV */}
              <motion.a
                href={myCV}
                download="Tharushi_Paranagama_CV.pdf"
                whileHover={{
                  y: -3,
                  scale: 1.02
                }}
                whileTap={{ scale: 0.97 }}
                className="
                  group relative overflow-hidden
                  inline-flex items-center justify-center
                  gap-3 px-7 py-4
                  bg-violet-600 hover:bg-violet-500
                  text-white font-semibold
                  rounded-xl transition-colors duration-300
                  shadow-lg shadow-violet-600/20
                "
              >
                <FiDownload className="text-xl" />

                <span>Download CV</span>

                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-r
                    from-transparent via-white/10
                    to-transparent
                    -translate-x-full
                    group-hover:translate-x-full
                    transition-transform duration-700
                  "
                />
              </motion.a>

              {/* Contact Button */}
              <motion.a
                href="#contact"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="
                  group inline-flex items-center
                  justify-center gap-3 px-7 py-4
                  bg-white/[0.03]
                  hover:bg-violet-500/10
                  border border-white/15
                  hover:border-violet-400/50
                  text-zinc-200 font-semibold
                  rounded-xl transition-all duration-300
                "
              >
                Get In Touch

                <FiArrowUpRight
                  className="
                    text-xl text-violet-400
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    transition-transform
                  "
                />
              </motion.a>

            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4"
            >

              <span
                className="
                  text-xs text-zinc-500
                  uppercase tracking-widest
                  hidden sm:block
                "
              >
                Follow me
              </span>

              <span
                className="
                  w-8 h-px bg-zinc-700
                  hidden sm:block
                "
              />

              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  whileHover={{
                    y: -5,
                    scale: 1.08
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="
                    flex items-center justify-center
                    w-12 h-12 rounded-xl
                    bg-white/[0.04]
                    border border-white/10
                    text-zinc-400
                    hover:text-violet-300
                    hover:border-violet-400/50
                    hover:bg-violet-500/10
                    transition-colors duration-300
                  "
                >
                  <social.icon className="text-xl" />
                </motion.a>
              ))}

            </motion.div>

          </motion.div>

          {/* Right Side - Profile Image */}
          <motion.div
            className="
              lg:col-span-5 order-1 lg:order-2
              flex justify-center lg:justify-end
            "
            variants={imageVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >

            <div
              className="
                relative w-full max-w-[280px]
                sm:max-w-[350px]
                lg:max-w-[420px]
              "
            >

              {/* Image Background Glow */}
              <div
                className="
                  absolute -inset-5
                  bg-gradient-to-br
                  from-violet-600/20
                  to-indigo-600/10
                  rounded-[2rem] blur-2xl
                "
              />

              {/* Decorative Border */}
              <div
                className="
                  absolute top-4 left-4
                  w-full h-full rounded-3xl
                  border border-violet-500/30
                "
              />

              {/* Profile Image Container */}
              <motion.div
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.4 }}
                className="
                  relative aspect-[4/5]
                  rounded-3xl overflow-hidden
                  border border-white/10
                  bg-[#151520]
                  shadow-2xl shadow-black/40
                "
              >
                <img
                  src={myPhoto}
                  alt="Tharushi Paranagama"
                  className="
                    w-full h-full
                    object-cover object-center
                  "
                />

                {/* Image Gradient */}
                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#09090f]/60
                    via-transparent
                    to-transparent
                  "
                />

              </motion.div>

              {/* Decorative Corner */}
              <div
                className="
                  absolute -top-3 -right-3
                  w-14 h-14
                  border-t-2 border-r-2
                  border-violet-400/60
                  rounded-tr-2xl
                "
              />

            </div>

          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{
          opacity: inView ? 1 : 0
        }}
        transition={{ delay: 1.2 }}
        className="
          absolute bottom-6 left-1/2
          -translate-x-1/2
          hidden lg:flex flex-col
          items-center gap-2
          text-zinc-500
          hover:text-violet-400
          transition-colors
        "
      >
        <span
          className="
            text-[10px] uppercase
            tracking-[0.25em]
          "
        >
          Scroll to explore
        </span>

        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity
          }}
        >
          <FiArrowDown className="text-lg" />
        </motion.div>

      </motion.a>

    </section>
  );
};

export default Hero;
