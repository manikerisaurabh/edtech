/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import first from "../assets/first.png";
import second from "../assets/second.png";
import third from "../assets/third.png";
import fourth from "../assets/fourth.png";

const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const particlesRef = useRef<any[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, radius: 100 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  const cards = [
    {
      title: "Study Abroad",
      bgColor: "from-red-500 to-red-700",
      icon: "🎓",
      image: first,
      description: "Access top universities worldwide with our guidance",
      accentColor: "#EF4444"
    },
    {
      title: "Career Launchpad",
      bgColor: "from-amber-500 to-orange-600",
      icon: "🚀",
      image: second,
      description: "Jumpstart your career with industry-relevant training",
      accentColor: "#F59E0B"
    },
    {
      title: "Professional Courses",
      bgColor: "from-blue-500 to-cyan-600",
      icon: "💼",
      image: third,
      description: "Upskill with courses designed by industry experts",
      accentColor: "#3B82F6"
    },
    {
      title: "Healthcare Jobs Abroad",
      bgColor: "from-purple-500 to-pink-600",
      icon: "🏥",
      image: fourth,
      description: "Secure healthcare positions in leading countries",
      accentColor: "#8B5CF6"
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / 200, 1);
      setScrollProgress(progress);
      setHeaderScrolled(scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      if (sectionRef.current && canvas) {
        canvas.width = sectionRef.current.offsetWidth;
        canvas.height = sectionRef.current.offsetHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      originalColor: string;
      opacity: number;
      originalX: number;
      originalY: number;
      angle: number;
      amplitude: number;
      frequency: number;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        this.originalX = x;
        this.originalY = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = color;
        this.originalColor = color;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.angle = Math.random() * Math.PI * 2;
        this.amplitude = Math.random() * 50 + 20;
        this.frequency = Math.random() * 0.01 + 0.01;
      }

      update() {
        const dx = mouseRef.current.x - this.x;
        const dy = mouseRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseRef.current.radius) {
          const angle = Math.atan2(dy, dx);
          const force = (mouseRef.current.radius - distance) / mouseRef.current.radius;
          this.x -= Math.cos(angle) * force * 5;
          this.y -= Math.sin(angle) * force * 5;
        } else {
          this.x += (this.originalX - this.x) * 0.05;
          this.y += (this.originalY - this.y) * 0.05;
        }

        this.angle += this.frequency;
        this.y += Math.sin(this.angle) * 0.5;
        this.x += Math.cos(this.angle) * 0.3;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = `${this.color}${Math.floor(this.opacity * 255).toString(16).padStart(2, '0')}`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const createParticles = () => {
      particlesRef.current = [];
      const particleCount = 100;
      const currentColor = cards[activeIndex].accentColor;

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particlesRef.current.push(new Particle(x, y, currentColor));
      }
    };

    createParticles();

    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.fillStyle = 'rgba(255, 249, 237, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach(particle => {
        particle.update();
        particle.draw(ctx);
      });

      ctx.strokeStyle = `${cards[activeIndex].accentColor}20`;
      ctx.lineWidth = 0.5;

      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x;
          const dy = particlesRef.current[i].y - particlesRef.current[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [activeIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovering) {
        setActiveIndex((prev) => (prev + 1) % cards.length);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [cards.length, isHovering]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });

      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const calculateTransform = (depth: number) => {
    return `translate(${mousePosition.x * depth}px, ${mousePosition.y * depth}px)`;
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    tap: { scale: 0.98 }
  };

  return (
    <>
      <Header scrollProgress={scrollProgress} isScrolled={headerScrolled} />
      <section
        ref={sectionRef}
        className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 overflow-hidden"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-60"
        />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-orange-500/20 to-amber-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              transform: calculateTransform(50),
            }}
          />
        </div>

        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                background: `linear-gradient(45deg, ${cards[activeIndex].accentColor}30, ${cards[(activeIndex + 1) % cards.length].accentColor}30)`,
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
            <div className="space-y-8 relative">
              <motion.div
                className="absolute -top-10 -left-10 w-40 h-40 bg-red-500/10 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <motion.div
                className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-red-100"
                initial="hidden"
                animate="visible"
                variants={textVariants}
                style={{ transform: calculateTransform(5) }}
              >
                <span className="text-2xl">🚀</span>
                <span className="text-red-500 font-semibold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                  Exclusively Created Programs
                </span>
              </motion.div>

              <div className="space-y-4">
                <motion.h1
                  className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight"
                  initial="hidden"
                  animate="visible"
                  variants={textVariants}
                  style={{ transform: calculateTransform(8) }}
                >
                  India's{" "}
                  <span className="relative inline-block">
                    <span className="text-red-500 relative z-10">#1</span>
                    <motion.div
                      className="absolute -inset-4 bg-red-500/20 rounded-full -z-10"
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </span>
                </motion.h1>
                <motion.h2
                  className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent leading-tight"
                  initial="hidden"
                  animate="visible"
                  variants={textVariants}
                  transition={{ delay: 0.2 }}
                  style={{ transform: calculateTransform(8) }}
                >
                  Career Accelerator
                </motion.h2>
              </div>

              <motion.p
                className="text-gray-700 text-lg leading-relaxed max-w-lg"
                initial="hidden"
                animate="visible"
                variants={textVariants}
                transition={{ delay: 0.4 }}
                style={{ transform: calculateTransform(5) }}
              >
                We offer industry-leading & career-focused training, internship to
                enhance your skills, secure a meaningful career, and bring your
                study-abroad dream a reality.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial="hidden"
                animate="visible"
                variants={textVariants}
                transition={{ delay: 0.6 }}
                style={{ transform: calculateTransform(3) }}
              >
                <motion.button
                  className="group relative bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg overflow-hidden shadow-xl"
                  whileHover="hover"
                  whileTap="tap"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    whileHover={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="flex items-center space-x-2 relative z-10">
                    <span>Start Your Journey</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </motion.button>

                <motion.button
                  className="group relative bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg border border-gray-200 hover:border-red-300 overflow-hidden shadow-lg"
                  whileHover="hover"
                  whileTap="tap"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-orange-500/0"
                    whileHover={{
                      background: "linear-gradient(to right, rgba(239, 68, 68, 0.05), rgba(249, 115, 22, 0.05))"
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="flex items-center space-x-2">
                    <span>Explore Programs</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </motion.button>
              </motion.div>
            </div>

            <div className="relative h-[600px] w-full perspective-1000">
              <motion.div
                className="relative w-full h-full transform-style-3d"
                animate={{
                  rotateY: mousePosition.x * 15,
                  rotateX: mousePosition.y * -15
                }}
                transition={{ type: "spring", damping: 15, stiffness: 100 }}
              >
                <AnimatePresence mode="wait">
                  {cards.map((card, i) => {
                    if (i !== activeIndex) return null;

                    return (
                      <motion.div
                        key={i}
                        className="absolute inset-0 rounded-3xl overflow-hidden"
                        initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        exit={{ opacity: 0, scale: 1.2, rotateY: 180 }}
                        transition={{ duration: 0.7, ease: "easeInOut" }}
                      >
                        <div className={`w-full h-full bg-gradient-to-br ${card.bgColor} p-8 text-white flex flex-col`}>
                          <div className="flex items-center mb-6">
                            <motion.span
                              className="text-4xl mr-3"
                              animate={{ rotate: [0, 10, -10, 0] }}
                              transition={{ duration: 0.5, delay: 0.5 }}
                            >
                              {card.icon}
                            </motion.span>
                            <h3 className="text-2xl font-bold">{card.title}</h3>
                          </div>

                          <p className="mb-6 text-white/90 flex-grow">{card.description}</p>

                          <div className="flex-grow flex items-center justify-center">
                            <motion.img
                              src={card.image}
                              alt={card.title}
                              className="max-h-44 object-contain"
                              style={{ filter: "drop-shadow(0 10px 8px rgba(0, 0, 0, 0.3))" }}
                              animate={{ y: [0, -10, 0] }}
                              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            />
                          </div>

                          <motion.button
                            className="mt-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg font-medium hover:bg-white/30 self-start"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Learn more
                          </motion.button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
                {cards.map((_, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-3 h-3 rounded-full relative overflow-hidden ${i === activeIndex ? 'bg-white scale-125' : 'bg-white/50'
                      }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {i === activeIndex && (
                      <motion.span
                        className="absolute inset-0 bg-white rounded-full origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5, ease: "linear" }}
                        onAnimationComplete={() => {
                          if (i === activeIndex && !isHovering) {
                            setActiveIndex((activeIndex + 1) % cards.length);
                          }
                        }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              <motion.button
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 rounded-full flex items-center justify-center text-white backdrop-blur-sm z-20"
                onClick={() => setActiveIndex((activeIndex - 1 + cards.length) % cards.length)}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              <motion.button
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 rounded-full flex items-center justify-center text-white backdrop-blur-sm z-20"
                onClick={() => setActiveIndex((activeIndex + 1) % cards.length)}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const Header: React.FC<{ scrollProgress: number; isScrolled: boolean }> = ({ scrollProgress, isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const studyDestinations = [
    { name: "United States", flag: "🇺🇸", universities: 120 },
    { name: "United Kingdom", flag: "🇬🇧", universities: 85 },
    { name: "Canada", flag: "🇨🇦", universities: 75 },
    { name: "Australia", flag: "🇦🇺", universities: 65 },
    { name: "Germany", flag: "🇩🇪", universities: 55 },
  ];

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'py-2 bg-white/95 backdrop-blur-md shadow-lg' : 'py-4 bg-transparent'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative">
              <motion.div
                className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                L
              </motion.div>
              <motion.span
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <span className={`font-bold text-2xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent ${isScrolled ? '' : 'text-white'}`}>
              Launchzo
            </span>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-8">
            <motion.a
              href="#"
              className={`relative font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-red-500' : 'text-black/90 hover:text-black'}`}
              whileHover={{ y: -2 }}
            >
              Home
              {scrollProgress > 0.1 && (
                <motion.div
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-red-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.a>

            <motion.a
              href="#"
              className={`relative font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-red-500' : 'text-black/90 hover:text-black'}`}
              whileHover={{ y: -2 }}
            >
              About
            </motion.a>

            <motion.div
              className="relative"
              onHoverStart={() => setActiveDropdown('study')}
              onHoverEnd={() => setActiveDropdown(null)}
            >
              <motion.button
                className={`flex items-center font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-red-500' : 'text-black/90 hover:text-black'}`}
                whileHover={{ y: -2 }}
              >
                Study Destinations
                <motion.span
                  animate={{ rotate: activeDropdown === 'study' ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {activeDropdown === 'study' && (
                  <motion.div
                    className="absolute top-full left-0 mt-2 w-80 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-3">Popular Destinations</h3>
                      <div className="space-y-2">
                        {studyDestinations.map((destination, i) => (
                          <motion.a
                            key={i}
                            href="#"
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                            whileHover={{ x: 5 }}
                          >
                            <div className="flex items-center">
                              <span className="text-2xl mr-3">{destination.flag}</span>
                              <span className="font-medium text-gray-700">{destination.name}</span>
                            </div>
                            <span className="text-sm text-gray-500">{destination.universities}+ universities</span>
                          </motion.a>
                        ))}
                      </div>
                    </div>
                    <div className="border-t border-gray-100 p-4 bg-gray-50">
                      <motion.a
                        href="#"
                        className="flex items-center text-red-500 font-medium justify-center"
                        whileHover={{ x: 5 }}
                      >
                        View all destinations
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </motion.a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.a
              href="#"
              className={`relative font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-red-500' : 'text-black/90 hover:text-black'}`}
              whileHover={{ y: -2 }}
            >
              Contact
            </motion.a>
          </nav>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.button
              className="hidden lg:flex items-center bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{
                background: "linear-gradient(to right, #ef4444, #f97316)",
                transition: { duration: 0.3 }
              }}
            >
              <span>Sign Up</span>
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </motion.button>
          </motion.div>

          <motion.button
            className="lg:hidden flex flex-col space-y-1.5 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className={`w-6 h-0.5 rounded-full ${isScrolled ? 'bg-gray-800' : 'bg-white'}`}
              animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 6 : 0 }}
            />
            <motion.span
              className={`w-6 h-0.5 rounded-full ${isScrolled ? 'bg-gray-800' : 'bg-white'}`}
              animate={{ opacity: isMenuOpen ? 0 : 1 }}
            />
            <motion.span
              className={`w-6 h-0.5 rounded-full ${isScrolled ? 'bg-gray-800' : 'bg-white'}`}
              animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -6 : 0 }}
            />
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 bg-white/95 backdrop-blur-md z-40 pt-20 px-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col space-y-6 text-lg font-medium">
              <motion.a
                href="#"
                className="py-3 border-b border-gray-100"
                whileHover={{ x: 10 }}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </motion.a>
              <motion.a
                href="#"
                className="py-3 border-b border-gray-100"
                whileHover={{ x: 10 }}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </motion.a>
              <motion.a
                href="#"
                className="py-3 border-b border-gray-100"
                whileHover={{ x: 10 }}
                onClick={() => setIsMenuOpen(false)}
              >
                Study Destinations
              </motion.a>
              <motion.a
                href="#"
                className="py-3 border-b border-gray-100"
                whileHover={{ x: 10 }}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </motion.a>
              <motion.button
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 rounded-xl font-semibold mt-4"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default HeroSection;