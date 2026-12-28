
import React, { useState, useEffect, useMemo } from 'react';

import {
  FiMenu,
  FiX,
  FiDownload,
  FiArrowUpRight
} from 'react-icons/fi';

import { motion, AnimatePresence } from 'framer-motion';

import myCV from '../assets/Tharushi_CV.pdf';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = useMemo(() => [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Education', id: 'education' },
    { name: 'Contact', id: 'contact' }
  ], []);

  // Handle scroll and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 150;

      let currentSection = 'home';

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section && section.offsetTop <= scrollPosition) {
          currentSection = item.id;
        }
      });

      // Handle bottom of the page
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10
      ) {
        currentSection = navItems[navItems.length - 1].id;
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [navItems]);

  // Smooth navigation
  const handleNavClick = (id) => {
    const element = document.getElementById(id);

    if (element) {
      const navbarOffset = 85;

      const elementPosition =
        element.getBoundingClientRect().top +
        window.scrollY;

      window.scrollTo({
        top: Math.max(0, elementPosition - navbarOffset),
        behavior: 'smooth'
      });

      setActiveSection(id);
      setIsOpen(false);
    }
  };

  // Close mobile menu with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navbarVariants = {
    hidden: {
      y: -100,
      opacity: 0
    },

    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      y: -12,
      scale: 0.98
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.25,
        staggerChildren: 0.05
      }
    },

    exit: {
      opacity: 0,
      y: -10,
      scale: 0.98,
      transition: {
        duration: 0.2
      }
    }
  };

  const mobileItemVariants = {
    hidden: {
      opacity: 0,
      x: -10
    },

    visible: {
      opacity: 1,
      x: 0
    }
  };

  return (
    <motion.nav
      aria-label="Main navigation"
      initial="hidden"
      animate="visible"
      variants={navbarVariants}
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500
        ${scrolled ? 'py-2' : 'py-4'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Main Navbar Container */}
        <div
          className={`
            relative rounded-2xl
            border transition-all duration-500

            ${scrolled || isOpen
              ? `
                bg-[#101018]/95
                backdrop-blur-xl
                border-white/10
                shadow-xl shadow-black/30
              `
              : `
                bg-[#09090f]/60
                backdrop-blur-md
                border-white/[0.06]
              `
            }
          `}
        >

          <div
            className="
              flex items-center justify-between
              gap-4 px-4 sm:px-6
              py-3 lg:py-3.5
            "
          >

            {/* Logo - Text Only */}
            <motion.button
              type="button"
              onClick={() => handleNavClick('home')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="
                flex flex-col flex-shrink-0
                text-left group
              "
              aria-label="Go to home"
            >

              <span
                className="
                  text-base sm:text-lg
                  font-bold tracking-tight
                  text-zinc-100
                  group-hover:text-violet-300
                  transition-colors duration-300
                "
              >
                Tharushi

                <span className="hidden sm:inline">
                  {' '}Paranagama
                </span>

                <span className="text-violet-400">
                  .
                </span>
              </span>

              <span
                className="
                  text-[9px] sm:text-[10px]
                  text-violet-400
                  font-medium uppercase
                  tracking-[0.22em]
                  mt-0.5
                "
              >
                Portfolio
              </span>

            </motion.button>

            {/* Desktop Navigation */}
            <div
              className="
                hidden lg:flex items-center
                gap-1 p-1 rounded-xl
                bg-white/[0.025]
                border border-white/[0.04]
              "
            >

              {navItems.map((item) => (
                <motion.button
                  type="button"
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  whileTap={{ scale: 0.96 }}
                  aria-current={
                    activeSection === item.id
                      ? 'location'
                      : undefined
                  }
                  className={`
                    relative px-4 xl:px-5 py-2.5
                    rounded-lg text-sm font-medium
                    transition-colors duration-300

                    ${activeSection === item.id
                      ? 'text-violet-300'
                      : 'text-zinc-400 hover:text-zinc-100'
                    }
                  `}
                >

                  {/* Active Tab Background */}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="desktopActiveTab"
                      className="
                        absolute inset-0
                        rounded-lg
                        bg-violet-500/10
                        border border-violet-400/15
                      "
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 350,
                        damping: 30
                      }}
                    />
                  )}

                  {/* Navigation Label */}
                  <span className="relative z-10">
                    {item.name}
                  </span>

                  {/* Active Dot */}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="desktopActiveDot"
                      className="
                        absolute -bottom-0.5 left-1/2
                        -translate-x-1/2
                        w-1 h-1 rounded-full
                        bg-violet-400
                      "
                    />
                  )}

                </motion.button>
              ))}

            </div>

            {/* Desktop CV Button */}
            <motion.a
              href={myCV}
              download="Tharushi_Paranagama_CV.pdf"
              whileHover={{
                y: -2,
                scale: 1.02
              }}
              whileTap={{ scale: 0.96 }}
              className="
                hidden lg:inline-flex
                items-center justify-center gap-2
                px-5 py-2.5
                bg-violet-600 hover:bg-violet-500
                rounded-xl
                text-white text-sm font-semibold
                shadow-lg shadow-violet-600/15
                transition-colors duration-300
              "
            >
              <FiDownload className="text-base" />

              Download CV

            </motion.a>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">

              {/* Mobile CV Button */}
              <motion.a
                href={myCV}
                download="Tharushi_Paranagama_CV.pdf"
                aria-label="Download CV"
                whileTap={{ scale: 0.95 }}
                className="
                  flex items-center justify-center gap-2
                  h-10 px-3 sm:px-4
                  bg-violet-600 hover:bg-violet-500
                  text-white rounded-xl
                  text-sm font-medium
                  transition-colors duration-300
                "
              >
                <FiDownload className="text-base" />

                <span className="hidden sm:inline">
                  CV
                </span>

              </motion.a>

              {/* Mobile Menu Toggle */}
              <motion.button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.9 }}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="
                  w-10 h-10 flex items-center justify-center
                  rounded-xl
                  bg-white/[0.04]
                  border border-white/10
                  text-violet-300
                  hover:bg-violet-500/10
                  hover:border-violet-400/30
                  transition-all duration-300
                "
              >

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isOpen ? 'close' : 'menu'}
                    initial={{
                      opacity: 0,
                      rotate: -45
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0
                    }}
                    exit={{
                      opacity: 0,
                      rotate: 45
                    }}
                    transition={{ duration: 0.15 }}
                  >

                    {isOpen
                      ? <FiX size={22} />
                      : <FiMenu size={22} />
                    }

                  </motion.div>
                </AnimatePresence>

              </motion.button>

            </div>

          </div>

          {/* Mobile Navigation Menu */}
          <AnimatePresence>

            {isOpen && (
              <motion.div
                id="mobile-navigation"
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="
                  lg:hidden
                  absolute top-full left-0 right-0
                  mt-3 p-3
                  bg-[#151520]/95
                  backdrop-blur-xl
                  rounded-2xl
                  border border-white/10
                  shadow-2xl shadow-black/40
                  max-h-[75vh] overflow-y-auto
                "
              >

                <div
                  className="
                    px-3 py-2 mb-2
                    text-[10px] uppercase
                    tracking-[0.2em]
                    text-zinc-500
                  "
                >
                  Navigation
                </div>

                <div className="space-y-1">

                  {navItems.map((item, index) => (
                    <motion.button
                      type="button"
                      key={item.id}
                      variants={mobileItemVariants}
                      onClick={() => handleNavClick(item.id)}
                      whileTap={{ scale: 0.98 }}
                      aria-current={
                        activeSection === item.id
                          ? 'location'
                          : undefined
                      }
                      className={`
                        w-full flex items-center
                        justify-between
                        px-4 py-3.5 rounded-xl
                        border text-left
                        transition-all duration-300

                        ${activeSection === item.id
                          ? `
                            bg-violet-500/10
                            border-violet-400/20
                            text-violet-300
                          `
                          : `
                            border-transparent
                            text-zinc-400
                            hover:bg-white/[0.04]
                            hover:text-white
                          `
                        }
                      `}
                    >

                      <div className="flex items-center gap-3">

                        <span
                          className="
                            text-xs font-mono
                            text-zinc-500
                          "
                        >
                          0{index + 1}
                        </span>

                        <span className="font-medium">
                          {item.name}
                        </span>

                      </div>

                      {activeSection === item.id
                        ? (
                          <motion.div
                            layoutId="mobileActiveDot"
                            className="
                              w-2 h-2 rounded-full
                              bg-violet-400
                              shadow-lg shadow-violet-400/40
                            "
                          />
                        )
                        : (
                          <FiArrowUpRight
                            className="
                              text-zinc-600 text-base
                            "
                          />
                        )
                      }

                    </motion.button>
                  ))}

                </div>

                {/* Divider */}
                <div className="h-px bg-white/[0.07] my-4" />

                {/* Mobile Download CV */}
                <motion.a
                  href={myCV}
                  download="Tharushi_Paranagama_CV.pdf"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsOpen(false)}
                  className="
                    w-full flex items-center
                    justify-center gap-3
                    px-6 py-3.5
                    bg-violet-600 hover:bg-violet-500
                    rounded-xl text-white
                    font-semibold
                    shadow-lg shadow-violet-600/15
                    transition-colors duration-300
                  "
                >
                  <FiDownload size={18} />

                  Download CV

                </motion.a>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </motion.nav>
  );
};

export default Navbar;
