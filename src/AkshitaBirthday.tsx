import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { Stars, Sparkles, Cake, Gift, Music, Moon, Diamond } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { BirthdayCard1, BirthdayCard2, BirthdayCard3, BirthdayCard4 } from './BirthdayCards';

gsap.registerPlugin(ScrollTrigger);

const AkshitaBirthday = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // GSAP Animations
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from(".hero-title span", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out",
      });

      gsap.from(".hero-image", {
        scale: 1.2,
        opacity: 0,
        duration: 2,
        ease: "power2.out",
      });

      // Scroll Animations for sections
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section.querySelectorAll(".reveal-item"), {
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
        });
      });

      // Horizontal Scroll / Parallax for gallery
      gsap.to(".gallery-track", {
        scrollTrigger: {
          trigger: ".gallery-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        x: "-20%",
        ease: "none",
      });
    }, containerRef);

    return () => {
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  const playMagicSFX = () => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const context = new AudioContext();
    const now = context.currentTime;

    const playTing = (time: number, freq: number, dur: number, vol: number) => {
      const osc = context.createOscillator();
      const gain = context.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.05, time + dur);

      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      const filter = context.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(2000, time);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);

      osc.start(time);
      osc.stop(time + dur);
    };

    // Crystalline cluster
    const cluster = [2000, 2400, 2800, 3200, 4000, 4800, 5600];
    cluster.forEach((f, i) => {
      playTing(now + i * 0.03, f, 0.6, 0.1);
    });

    // Shimmering noise
    const bufferSize = context.sampleRate * 0.5;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = context.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = context.createGain();
    const noiseFilter = context.createBiquadFilter();

    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(8000, now);
    noiseFilter.Q.setValueAtTime(10, now);

    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.linearRampToValueAtTime(0.05, now + 0.02);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(context.destination);
    noise.start(now);
  };

  const triggerConfetti = () => {
    playMagicSFX();

    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 1000
    };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#fb7185', '#fda4af', '#ffffff']
    });
    fire(0.2, {
      spread: 60,
      colors: ['#be123c', '#fb7185']
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
      colors: ['#fb7185', '#fce7f3', '#ffffff']
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      colors: ['#fb7185', '#f43f5e']
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ['#fff1f2', '#fb7185']
    });

    // Multiple bursts
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#9B1B30', '#F5F0EB', '#FAF5F0', '#E8B4B8'],
      ticks: 300,
    });

    setTimeout(() => {
      confetti({
        particleCount: 150,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#fb7185', '#ffffff']
      });
      confetti({
        particleCount: 150,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#fb7185', '#ffffff']
      });
    }, 250);

    gsap.to(".magic-button", {
      scale: 0.9,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });
  };

  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    // Disable scrolling when overlay is active
    if (showOverlay) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showOverlay]);

  const handleEnter = () => {
    setShowOverlay(false);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(console.error);
    }
    triggerConfetti();
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div ref={containerRef} className="relative selection:bg-red-100 selection:text-[#9B1B30] bg-[#F5F0EB] min-h-screen overflow-hidden">
      <div className="noise" />
      <div className="grid-overlay" />

      {/* Enter Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showOverlay ? 1 : 0, pointerEvents: showOverlay ? 'auto' : 'none' }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] bg-[#F5F0EB] flex flex-col items-center justify-center p-4"
      >
        <div className="text-center relative">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-[#9B1B30] flex items-center justify-center mb-6 shadow-2xl">
              <Gift className="w-10 h-10 text-white animate-pulse" />
            </div>
            <h2 className="font-serif text-4xl md:text-6xl text-[#9B1B30] mb-4">Akshita's Birthday</h2>
            <p className="font-sans text-[#2A2A2A] uppercase tracking-[0.3em] text-xs md:text-sm opacity-60">A Premium Celebration</p>
          </motion.div>

          <motion.button
            onClick={handleEnter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full"
          >
            <span className="absolute inset-0 w-full h-full bg-[#9B1B30] group-hover:bg-[#801628] transition-colors duration-300" />
            <span className="relative flex items-center gap-3 text-white font-sans text-xs uppercase tracking-[0.2em] font-bold">
              <span>Enter Celebration</span>
              <Stars className="w-4 h-4" />
            </span>
          </motion.button>
        </div>
      </motion.div>

      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src="https://cdn.pixabay.com/download/audio/2022/03/10/audio_4a3b6c8c8f.mp3" type="audio/mpeg" />
      </audio>

      {/* Floating Music Player */}
      <motion.button
        onClick={toggleMusic}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#9B1B30] text-white flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 group"
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
      >
        <Music className={`w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${isPlaying ? 'animate-pulse' : ''}`} />
        <span className="absolute -top-12 right-0 bg-[#2A2A2A] text-white px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          {isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
      </motion.button>

      {/* Animated Decorative Sparkles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute text-[#9B1B30]/20"
            initial={{
              x: `${Math.random() * 100}%`,
              y: `${Math.random() * 100}%`,
              scale: 0,
              rotate: 0
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          >
            <Sparkles size={20 + Math.random() * 20} />
          </motion.div>
        ))}
      </div>

      {/* Morphing Blob Backgrounds */}
      <div className="fixed top-20 -left-40 w-96 h-96 blob-morph pointer-events-none" />
      <div className="fixed bottom-20 -right-40 w-96 h-96 blob-morph pointer-events-none" style={{ animationDelay: '4s' }} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blob-morph pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 h-1 bg-[#9B1B30] z-[100] origin-left"
        style={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ ease: "linear" }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-4 md:p-6 lg:p-8 flex justify-between items-center bg-[#F5F0EB]/80 backdrop-blur-sm border-b border-[#9B1B30]/5 transition-all duration-300">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="circle-accent w-10 h-10 md:w-12 md:h-12 border border-[#9B1B30]/20 rounded-full flex items-center justify-center">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#9B1B30]" />
          </div>
          <div className="font-serif text-base md:text-lg lg:text-xl tracking-[0.2em] md:tracking-[0.3em] uppercase font-bold text-[#2A2A2A]">AKSHITA</div>
        </div>
        <div className="hidden md:flex gap-4 md:gap-6">
          <a href="#about" className="editorial-tag">The Essence</a>
          <a href="#gallery" className="editorial-tag">Portraits</a>
          <a href="#wish" className="editorial-tag">Vows</a>
        </div>
        <div className="md:hidden">
          {/* Mobile Menu Icon placeholder - simple hamburger for now if needed, or just keep it clean */}
          <div className="p-2">
            <div className="w-6 h-0.5 bg-[#9B1B30] mb-1"></div>
            <div className="w-4 h-0.5 bg-[#9B1B30] ml-auto"></div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden" ref={heroRef}>
        <div className="absolute inset-0 z-0">
          <motion.div
            className="hero-image absolute inset-0 opacity-15 scale-110"
            animate={{
              x: mousePos.x * -1.5,
              y: mousePos.y * -1.5,
              rotate: mousePos.x * 0.05
            }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          >
            <img
              src="https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop"
              alt=""
              className="w-full h-full object-cover grayscale"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#fdfaf7]/0 via-[#fdfaf7]/50 to-[#fdfaf7]" />
        </div>

        {/* Floating Interactive Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-200/40"
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                x: (Math.random() - 0.5) * 100,
                y: (Math.random() - 0.5) * 100,
                rotate: 360
              }}
              style={{
                translateX: mousePos.x * (i + 1) * 0.5,
                translateY: mousePos.y * (i + 1) * 0.5
              }}
              transition={{
                x: { duration: Math.random() * 10 + 20, repeat: Infinity, ease: "linear" },
                y: { duration: Math.random() * 10 + 20, repeat: Infinity, ease: "linear" },
                rotate: { duration: Math.random() * 20 + 20, repeat: Infinity, ease: "linear" }
              }}
            >
              {i % 2 === 0 ? <Sparkles size={32} /> : <Diamond size={24} />}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="z-10 text-center hero-title px-4"
          animate={{ x: mousePos.x, y: mousePos.y }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
        >
          <h2 className="text-[10px] uppercase tracking-[0.6em] mb-6 md:mb-10 font-sans font-bold opacity-40 overflow-hidden">
            <span className="block mt-2">A Tribute to Eternal Grace</span>
          </h2>
          <h1 className="text-5xl md:text-[9rem] lg:text-[10rem] font-serif font-extralight leading-[0.9] overflow-hidden tracking-tighter relative">
            <span className="block text-[#2A2A2A]">Happy</span>
            <span className="block italic mt-1 md:mt-2 text-[#9B1B30] font-light">Birthday</span>
            <span className="block mt-1 md:mt-2 text-[#2A2A2A]">Akshita</span>

            {/* Unique Decorative Line */}
            <motion.div
              className="absolute -right-4 top-1/2 w-24 h-24 md:w-48 md:h-48 rounded-full border border-[#9B1B30]/20 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </h1>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] uppercase tracking-widest opacity-40">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#9B1B30] to-transparent" />
        </motion.div>
      </section>

      {/* Intro Message Section */}
      <section id="about" className="reveal-section min-h-screen py-20 md:py-40 px-6 md:px-8 flex flex-col items-center justify-center text-center max-w-5xl mx-auto">
        <h3 className="reveal-item font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.2] mb-10 md:mb-16 tracking-tight text-[#2A2A2A]">
          To the one who brings <span className="italic font-light">light</span> wherever she goes, whose <span className="text-[#9B1B30] font-medium">smile</span> is a sunrise and whose heart is a <span className="italic font-light">masterpiece</span>.
        </h3>
        <div className="reveal-item w-20 h-[1px] bg-[#9B1B30] mb-16" />
        <p className="reveal-item font-sans text-lg text-neutral-400 leading-relaxed max-w-2xl font-light tracking-wide uppercase text-[11px]">
          Akshita, today we celebrate more than just another year. We celebrate your kindness, your resilience, and the beautiful way you make everyone around you feel special. May your day be as premium and elegant as your soul.
        </p>
      </section>

      {/* Gallery Section - Unique Masonry Layout */}
      <section id="gallery" className="gallery-section py-24 md:py-40 bg-[#F5F0EB] border-y border-[#9B1B30]/20 relative">
        <div className="absolute top-8 right-8 barcode hidden md:flex">
          {[1, 0.6, 1, 0.4, 1, 0.8, 0.3, 1, 0.5, 1, 0.7, 1].map((h, i) => (
            <div key={i} className="barcode-line" style={{ height: `${h * 60}px` }} />
          ))}
        </div>
        <div className="px-6 md:px-8 mb-16 md:mb-24 flex flex-col items-center text-center">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-8xl tracking-tighter mb-4 text-[#2A2A2A]">Birthday Cards.</h2>
          <p className="text-[10px] uppercase tracking-[0.5em] opacity-40 font-bold">Designed with love & elegance</p>
        </div>

        {/* Masonry Grid Layout */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-auto">

            {/* Card 1 - Tall with enhanced animations */}
            <motion.div
              initial={{ opacity: 0, y: 60, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{ scale: 1.03, y: -12, rotateZ: 1, boxShadow: "0 20px 40px rgba(155, 27, 48, 0.2)" }}
              className="border-2 border-[#9B1B30]/20 bg-white transition-all duration-500 cursor-pointer relative group overflow-hidden row-span-2 shadow-lg"
            >
              <BirthdayCard1 />
              <div className="absolute inset-0 bg-gradient-to-br from-[#9B1B30]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#9B1B30] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </motion.div>

            {/* Card 2 - Medium */}
            <motion.div
              initial={{ opacity: 0, y: 60, rotateY: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.03, y: -12, rotateZ: -1, boxShadow: "0 20px 40px rgba(155, 27, 48, 0.2)" }}
              className="border-2 border-[#9B1B30]/20 bg-white transition-all duration-500 cursor-pointer relative group overflow-hidden shadow-lg"
            >
              <BirthdayCard2 />
              <div className="absolute inset-0 bg-gradient-to-bl from-[#9B1B30]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#9B1B30] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <Stars className="w-4 h-4 text-white" />
              </div>
            </motion.div>

            {/* Card 3 - Tall */}
            <motion.div
              initial={{ opacity: 0, y: 60, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              whileHover={{ scale: 1.03, y: -12, rotateZ: 1, boxShadow: "0 20px 40px rgba(155, 27, 48, 0.2)" }}
              className="border-2 border-[#9B1B30]/20 bg-white transition-all duration-500 cursor-pointer relative group overflow-hidden row-span-2 shadow-lg"
            >
              <BirthdayCard3 />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#9B1B30]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#9B1B30] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <Cake className="w-4 h-4 text-white" />
              </div>
            </motion.div>

            {/* Card 4 - Medium */}
            <motion.div
              initial={{ opacity: 0, y: 60, rotateY: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.03, y: -12, rotateZ: -1, boxShadow: "0 20px 40px rgba(155, 27, 48, 0.2)" }}
              className="border-2 border-[#9B1B30]/20 bg-white transition-all duration-500 cursor-pointer relative group overflow-hidden shadow-lg"
            >
              <BirthdayCard4 />
              <div className="absolute inset-0 bg-gradient-to-tl from-[#9B1B30]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#9B1B30] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <Gift className="w-4 h-4 text-white" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Interactive Wishes Section */}
      <section id="wish" className="reveal-section min-h-screen py-40 px-8 flex flex-col items-center justify-center bg-white relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#9B1B30]/30 to-transparent" />
        <div className="absolute top-8 left-8 vertical-text text-[#9B1B30]/40 hidden md:block">RUBY VOLUTION</div>
        <div className="max-w-5xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="reveal-item">
              <span className="text-[#9B1B30] font-serif italic text-xl mb-6 block tracking-wide font-semibold">The Grand Celebration</span>
              <h2 className="text-6xl md:text-7xl font-serif mb-10 tracking-tighter leading-none text-[#2A2A2A]">Make a Wish,<br />Akshita.</h2>
              <p className="text-neutral-500 mb-12 leading-relaxed font-light text-lg">
                Life is a series of moments, and today is one of the most beautiful ones. Take a second to think of everything you want for this coming year.
              </p>
              <button
                onClick={triggerConfetti}
                className="btn-red-maiden magic-button group"
              >
                <span>Unveil the Magic</span>
                <span className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                  <Sparkles className="w-4 h-4" />
                </span>
              </button>
            </div>

            <div className="reveal-item grid grid-cols-2 gap-6">
              {[
                { icon: Cake, label: "Elegance", bg: "bg-[#F5F0EB]" },
                { icon: Gift, label: "Luxe", bg: "bg-white", mt: true },
                { icon: Stars, label: "Magic", bg: "bg-white" },
                { icon: Music, label: "Rhythm", bg: "bg-[#F5F0EB]", mt: true }
              ].map((item, idx) => (
                <div key={idx} className={`p-10 ${item.bg} backdrop-blur-sm border-2 border-[#9B1B30]/10 flex flex-col items-center justify-center text-center hover:bg-[#9B1B30] hover:border-[#9B1B30] transition-all duration-700 group ${item.mt ? 'md:mt-12' : ''}`}>
                  <item.icon className="w-6 h-6 text-[#9B1B30] mb-6 group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
                  <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-[#2A2A2A] group-hover:text-white transition-colors">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Outro */}
      <footer className="reveal-section py-40 px-8 bg-[#2A2A2A] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <h2 className="reveal-item font-serif text-7xl md:text-[12rem] italic mb-20 tracking-tighter mix-blend-overlay opacity-50">Eternal.</h2>

        <div className="reveal-item flex flex-col items-center relative z-10">
          <div className="w-24 h-24 rounded-full border-2 border-white/20 flex items-center justify-center mb-12 hover:border-[#9B1B30] transition-colors duration-700 group cursor-pointer">
            <Moon className="w-6 h-6 text-[#C84B5C] group-hover:rotate-12 transition-transform duration-700" strokeWidth={1} />
          </div>
          <p className="opacity-30 uppercase tracking-[0.6em] text-[9px] mb-4 font-bold">Dedicated to the one</p>
          <div className="w-10 h-px bg-[#9B1B30]/50 mb-4" />
          <p className="font-serif text-2xl font-light tracking-wide">Akshita.</p>
          <p className="text-[10px] mt-20 opacity-20 uppercase tracking-[0.2em]">Designed with Love & Perfection</p>
        </div>
      </footer>
    </div>
  );
};

export default AkshitaBirthday;
