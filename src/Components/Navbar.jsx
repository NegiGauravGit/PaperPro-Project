import React, { useRef, useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from "@gsap/react";
import logo from '../assets/Images/paperpro logo.png';


const HowItWorksSketch = ({ pathRef }) => (
  <svg
    className="absolute pointer-events-none"
    style={{ bottom: '-6px', left: '-8px', width: 'calc(100% + 16px)', height: '18px', overflow: 'visible' }}
    viewBox="0 0 120 18"
    preserveAspectRatio="none"
  >
    <path
      ref={pathRef}
      d="M2,10 C8,14 18,15.5 30,14.5 C42,13.5 55,11 70,12 C82,12.8 95,15 108,13 C114,12.2 118,10.5 119,9"
      fill="none"
      stroke="#2563EB"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      ref={pathRef}
      d="M4,13.5 C14,16 28,16.5 45,15.5 C60,14.5 78,13 95,14 C105,14.5 112,14 118,12.5"
      fill="none"
      stroke="#2563EB"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeOpacity="0.35"
    />
  </svg>
);


const ProductsSketch = ({ pathRef }) => (
  <svg
    className="absolute pointer-events-none"
    style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 'calc(100% + 32px)', height: 'calc(100% + 24px)', overflow: 'visible' }}
    viewBox="0 0 110 52"
    preserveAspectRatio="none"
  >
    <path
      ref={pathRef}
      d="M55,4 C72,3 90,7 98,14 C108,22 106,33 98,40 C88,48 70,50 52,50 C34,50 16,48 8,40 C-1,32 1,19 10,11 C20,4 38,3 55,4 Z"
      fill="none"
      stroke="#2563EB"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


const CommunitySketch = ({ pathRef }) => (
  <svg
    className="absolute pointer-events-none"
    style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 'calc(100% + 36px)', height: 'calc(100% + 28px)', overflow: 'visible' }}
    viewBox="0 0 140 56"
    preserveAspectRatio="none"
  >
    <path
      ref={pathRef}
      d="M12,28 C10,18 14,8 24,5 C36,2 52,3 68,3 C86,3 106,2 118,8 C129,14 132,24 130,34 C128,44 120,51 106,52 C90,53 68,53 50,52 C32,51 14,48 10,38 C8,33 10,28 12,28"
      fill="none"
      stroke="#2563EB"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      ref={pathRef}
      d="M10,38 C8,42 9,46 14,47"
      fill="none"
      stroke="#2563EB"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


const SKETCHES = {
  'How It Works': HowItWorksSketch,
  Products: ProductsSketch,
  Community: CommunitySketch,
};


const NavLink = ({ href, children, isCTA = false }) => {
  const svgWrapRef = useRef(null);
  const timelineRef = useRef(null);
  const textRef = useRef(null);

  const pathsRef = useRef([]);
  const setPathRef = (el) => {
    if (el && !pathsRef.current.includes(el)) {
      pathsRef.current.push(el);
    }
  };

  const SketchComponent = SKETCHES[children];

  const initPaths = () => {
    pathsRef.current = [];
    if (svgWrapRef.current) {
      pathsRef.current = Array.from(svgWrapRef.current.querySelectorAll('path'));
    }
  };

  const handleMouseEnter = () => {
    initPaths();
    if (!pathsRef.current.length || !svgWrapRef.current) return;
    if (timelineRef.current) timelineRef.current.kill();

    const tl = gsap.timeline();

    gsap.set(svgWrapRef.current, { opacity: 1 });

    pathsRef.current.forEach((path, i) => {
      const len = path.getTotalLength?.() ?? 200;
      gsap.set(path, {
        strokeDasharray: len,
        strokeDashoffset: len,
        opacity: i === 0 ? 1 : 0.4,
      });
      tl.to(
        path,
        { strokeDashoffset: 0, duration: i === 0 ? 0.48 : 0.32, ease: 'power2.out' },
        i === 0 ? 0 : 0.2
      );
    });

    if (textRef.current) {
      tl.to(textRef.current, { y: -1, duration: 0.25, ease: 'power2.out' }, 0);
    }

    timelineRef.current = tl;
  };

  const handleMouseLeave = () => {
    initPaths();
    if (!pathsRef.current.length || !svgWrapRef.current) return;
    if (timelineRef.current) timelineRef.current.kill();

    const tl = gsap.timeline();

    pathsRef.current.forEach((path) => {
      const len = path.getTotalLength?.() ?? 200;
      tl.to(path, { strokeDashoffset: len, duration: 0.28, ease: 'power2.in' }, 0);
    });

    tl.to(svgWrapRef.current, { opacity: 0, duration: 0.15 }, 0.1);
    if (textRef.current) {
      tl.to(textRef.current, { y: 0, duration: 0.2, ease: 'power2.out' }, 0);
    }

    timelineRef.current = tl;
  };

  if (isCTA) {
    return (
      <li className="relative">
        <a
          href={href}
          className="inline-block px-5 py-2 rounded-lg border border-blue-600/30 bg-blue-50/50 text-blue-700 text-[14px] font-medium tracking-wide transition-all duration-250 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-sm hover:shadow-blue-200/50"
        >
          {children}
        </a>
      </li>
    );
  }

  return (
    <li className="relative">
      <a
        href={href}
        className="relative block px-1 py-1 text-[15px] font-medium text-gray-700 hover:text-gray-900 transition-colors duration-150 tracking-wide"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span ref={textRef} className="relative z-10 inline-block">
          {children}
        </span>
        <div ref={svgWrapRef} className="absolute inset-0 pointer-events-none opacity-0">
          {SketchComponent && <SketchComponent pathRef={setPathRef} />}
        </div>
      </a>
    </li>
  );
};


export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  const openMenu = () => setIsOpen(true);
  const closeMenu = () => setIsOpen(false);

  // Entrance + scroll
  useEffect(() => {
  if (!navRef.current) return;

  gsap.fromTo(
  navRef.current,
  {
    y: -200,
    opacity: 0,
  },
  {
    y: 0,
    opacity: 1,
    duration:2,
    ease: "expo.out",
  }
);

  const handleScroll = () => {
    setScrolled(window.scrollY > 20);
  };

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  useEffect(() => {
    if (!mobileMenuRef.current) return;
    if (isOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out' }
      );
      // Stagger links in
      const links = mobileMenuRef.current.querySelectorAll('.mobile-link');
      gsap.fromTo(
        links,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.4, ease: 'power2.out', delay: 0.15 }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        y: -16,
        duration: 0.28,
        ease: 'power2.in',
        onComplete: () => {
          if (mobileMenuRef.current) {
            gsap.set(mobileMenuRef.current, { clearProps: 'all' });
          }
        },
      });
    }
  }, [isOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className={`sticky top-5 z-40 max-w-5xl mx-4 md:mx-auto rounded-2xl border transition-all duration-400 ${
          scrolled
            ? 'bg-white/82 border-white/50 shadow-sm shadow-black/4'
            : 'bg-white/60 backdrop-blur-xl border border-white/30 shadow-lg shawdow-cyan-100/50'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3.5 md:px-7 md:py-4 relative">

          <div className="shrink-0 flex items-center z-20">
            <img
              src={logo}
              alt="PaperPro"
              className="h-13 w-auto object-contain transition-transform duration-300 ease-out hover:scale-110 cursor-pointer drop-shadow-sm"
            />
          </div>

          <ul
            className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-8 lg:gap-10 items-center"
          >
            <NavLink href="#how-it-works">How It Works</NavLink>
            <NavLink href="#products">Products</NavLink>
            <NavLink href="#community">Community</NavLink>
          </ul>

       
          <div className="flex items-center gap-3 z-10">
        
            <ul className="hidden md:flex">
              <NavLink href="#buy" isCTA>Buy Now</NavLink>
            </ul>

           
            <button className="md:hidden px-4 py-1.5 rounded-lg border border-blue-600/25 bg-blue-50/60 text-blue-700 text-[13px] font-medium tracking-wide">
              Buy Now
            </button>

       
            <button
              className="md:hidden p-1.5 hover:bg-black/5 rounded-lg transition-colors duration-200"
              onClick={openMenu}
              aria-label="Open menu"
            >
              <Menu size={24} strokeWidth={1.6} className="text-gray-700" />
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center md:hidden"
          style={{
            background: 'rgba(255,255,255,0.97)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
          }}
        >
    
          <button
            className="absolute top-5 right-5 p-2 rounded-xl hover:bg-black/5 transition-colors duration-200"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <X size={28} strokeWidth={1.5} className="text-gray-700" />
          </button>

          <div className="absolute top-5 left-5 flex items-center">
            <img
              src={logo}
              alt="PaperPro"
              className="h-10 w-auto object-contain transition-transform duration-300 ease-out hover:scale-105 cursor-pointer drop-shadow-sm"
            />
          </div>

          <ul className="flex flex-col items-center gap-9">
            {[
              { label: 'How It Works', href: '#how-it-works' },
              { label: 'Products', href: '#products' },
              { label: 'Community', href: '#community' },
            ].map(({ label, href }) => (
              <li key={label} className="mobile-link opacity-0">
                <a
                  href={href}
                  onClick={closeMenu}
                  className="text-[28px] font-light tracking-tight text-gray-800 hover:text-blue-600 transition-colors duration-200"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="mobile-link opacity-0 mt-3">
              <a
                href="#buy"
                onClick={closeMenu}
                className="inline-block px-9 py-3 rounded-xl border border-blue-600/30 bg-blue-50/60 text-blue-700 hover:bg-blue-600 hover:text-white transition-all duration-300 text-[17px] font-medium tracking-wide"
              >
                Buy Now
              </a>
            </li>
          </ul>

          <p className="absolute bottom-8 text-[12px] text-gray-400 tracking-widest uppercase font-medium">
            Health · Science · Care
          </p>
        </div>
      )}
    </>
  );
}
