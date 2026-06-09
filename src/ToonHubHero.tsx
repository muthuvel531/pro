import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react';

const PROJECTS = [
  // {
  //   title: 'Fuego Engine',
  //   subtitle: '3D Action Platformer',
  //   description: 'A stylized 3D action game project featuring dynamic lighting, real-time physics-based mechanics, and fully hand-sculpted character models.',
  //   tech: ['Unity 3D', 'C#', 'Blender', 'Substance'],
  //   src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
  //   bg: '#F4845F',
  //   panel: '#F79B7F'
  // },
   {
  title: "HOMEY",
  subtitle: "Web Sites",
  tech: ["React.js", "JavaScript", "Firebase", "HTML", "CSS"],
  description:
    "A modern real estate and property management platform built with React and Firebase.",
  details:
    "HOMEY is a fully responsive web application developed using React.js and Firebase. It features secure authentication, real-time database integration, property listings, user dashboards, and a modern UI. The application is deployed on a custom GoDaddy domain and optimized for desktop, tablet, and mobile devices.",
  gradient: "from-yellow-500 to-orange-700",
   bg: '#F4845F',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
     panel: '#F79B7F'
 
},
  // {
  //   title: 'Willow Eco',
  //   subtitle: 'Environmental Tracker',
  //   description: 'An interactive green tech platform built for community-driven tracking of environmental parameters and high-fidelity 3D map views.',
  //   tech: ['React', 'Three.js', 'Tailwind', 'Node.js'],
  //   src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
  //   bg: '#6BBF7A',
  //   panel: '#85CC92'
  // },

{
    title: "Building Management System",
    subtitle: "Web Sites",
    tech: ["HTML", "CSS", "JavaScript"],
    description:
      "A responsive website for managing building operations.",
    details:
      "This project is a fully responsive website for managing building operations, featuring a modern design and easy navigation.",
    gradient: "from-yellow-500 to-orange-800",
     src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
   bg: '#6BBF7A',
    panel: '#85CC92'
  },





  // {
  //   title: 'Sakura UI',
  //   subtitle: 'Cute Design System',
  //   description: 'A comprehensive frontend component library featuring custom 3D web illustrations, glowing glassmorphism styling, and premium motion dynamics.',
  //   tech: ['TypeScript', 'Framer Motion', 'CSS', 'Vite'],
  //   src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
  //   bg: '#E882B4',
  //   panel: '#ED9DC4'
  // },


  {
    title: "TASK MANAGER",
    
    tech: ["React.js", "Node.js", "MongoDB"],
    subtitle: "Web sites",
    description:
      "A simple task management application.",
    details:
      "A fully responsive task manager built with React.js and Node.js, featuring user authentication, task creation, editing, and deletion functionalities.",
    gradient: "from-green-500 to-teal-800",
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
    bg: '#E882B4',
  panel: '#ED9DC4'
    
  }
,

  // {
  //   title: 'Nimbus Cloud',
  //   subtitle: 'Cloud Operations Deck',
  //   description: 'A cloud infrastructure console dashboard utilizing interactive WebGL nodes to represent microservice statuses and server telemetry.',
  //   tech: ['Next.js', 'WebGL', 'Go', 'Docker'],
  //   src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
  //   bg: '#6EB5FF',
  //   panel: '#8DC4FF'
  // }

 {
  title: "SPORTS MANAGEMENT SYSTEM",
  category: "Web Sites",
  tech: [
    "HTML",
    "CSS",
    "JavaScript",
    "Firebase"
  ],
  description:
    "A complete platform for managing sports events, teams, and tournaments.",
  details:
    "Sports Management System is a modern web application that streamlines sports administration through player registration, team management, tournament scheduling, match result tracking, and leaderboard generation. Built with JavaScript and Firebase, the platform offers real-time updates, secure data management, and a responsive user experience across desktop and mobile devices.",
  gradient: "from-blue-500 to-indigo-800",
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
   bg: '#6EB5FF',
    panel: '#8DC4FF'
   
},

];

export default function ToonHubHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Preload images
  useEffect(() => {
    PROJECTS.forEach((proj) => {
      const preloadImg = new Image();
      preloadImg.src = proj.src;
    });
  }, []);

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const navigate = useCallback((direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsAnimating(false), 650);
    setActiveIndex((prev) => (direction === 'next' ? (prev + 1) % 4 : (prev + 3) % 4));
  }, [isAnimating]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigate('prev');
      if (e.key === 'ArrowRight') navigate('next');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  const center = activeIndex;
  const left = (activeIndex + 3) % 4;
  const right = (activeIndex + 1) % 4;

  const getRole = (idx: number) => {
    if (idx === center) return 'center';
    if (idx === left) return 'left';
    if (idx === right) return 'right';
    return 'back';
  };

  const getRoleStyles = (role: string) => {
    const transition = 'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1)';
    const base = {
      position: 'absolute' as const,
      aspectRatio: '0.6 / 1' as const,
      transform: 'translateX(-50%)' as const,
      transition,
      willChange: 'transform, filter, opacity' as const,
    };

    switch (role) {
      case 'center':
        return {
          ...base,
          left: '50%',
          transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
          filter: 'blur(0px)',
          opacity: 1,
          zIndex: 20,
          height: isMobile ? '60%' : '92%',
          bottom: isMobile ? '22%' : 0,
        };
      case 'left':
        return {
          ...base,
          left: isMobile ? '20%' : '30%',
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.85,
          zIndex: 10,
          height: isMobile ? '16%' : '28%',
          bottom: isMobile ? '32%' : '12%',
        };
      case 'right':
        return {
          ...base,
          left: isMobile ? '80%' : '70%',
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.85,
          zIndex: 10,
          height: isMobile ? '16%' : '28%',
          bottom: isMobile ? '32%' : '12%',
        };
      case 'back':
        return {
          ...base,
          left: '50%',
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(4px)',
          opacity: 1,
          zIndex: 5,
          height: isMobile ? '13%' : '22%',
          bottom: isMobile ? '32%' : '12%',
        };
      default:
        return base;
    }
  };

  const bgTransition = 'background-color 650ms cubic-bezier(0.4,0,0.2,1)';
  const grainSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`;

  return (
    <div
      id="projects"
      style={{
        backgroundColor: PROJECTS[activeIndex].bg,
        transition: bgTransition,
        fontFamily: "'Inter', sans-serif",
      }}
      className="relative w-full overflow-hidden"
    >
      <div className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>
        {/* Grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage: grainSvg,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        {/* Giant ghost text */}
        <div
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none transition-all duration-700"
          style={{
            zIndex: 2,
            top: '18%',
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(70px, 20vw, 300px)',
            fontWeight: 900,
            color: 'white',
            opacity: 0.12,
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {PROJECTS[activeIndex].title}
        </div>

        {/* Carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {PROJECTS.map((proj, idx) => {
            const role = getRole(idx);
            const styles = getRoleStyles(role);
            return (
              <div key={idx} style={styles}>
                <img
                  src={proj.src}
                  alt={proj.title}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom-left project copy & nav */}
        <div
          className="absolute bottom-16 left-4 sm:bottom-20 sm:left-24"
          style={{ zIndex: 60, maxWidth: 360 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white/80 mb-1">
            {PROJECTS[activeIndex].subtitle}
          </span>
          <h2
            className="font-black uppercase mb-2 sm:mb-3 text-2xl sm:text-[36px]"
            style={{
              color: 'white',
              opacity: 0.95,
              letterSpacing: '0.02em',
              fontFamily: "'Anton', sans-serif",
              lineHeight: 1.1,
            }}
          >
            {PROJECTS[activeIndex].title}
          </h2>
          <p
            className="hidden sm:block text-xs sm:text-sm mb-4"
            style={{
              color: 'white',
              opacity: 0.85,
              lineHeight: 1.6,
            }}
          >
            {PROJECTS[activeIndex].description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {PROJECTS[activeIndex].tech.map((t, i) => (
              <span
                key={i}
                className="text-[10px] px-2.5 py-1 bg-white/15 backdrop-blur-md rounded-full text-white font-medium border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('prev')}
              className="flex items-center justify-center rounded-full"
              style={{
                width: isMobile ? 44 : 54,
                height: isMobile ? 44 : 54,
                backgroundColor: 'transparent',
                border: '2px solid white',
                transition: 'transform 150ms, background-color 150ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.08)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Previous Project"
            >
              <ArrowLeft size={22} strokeWidth={2.25} color="white" />
            </button>
            <button
              onClick={() => navigate('next')}
              className="flex items-center justify-center rounded-full"
              style={{
                width: isMobile ? 44 : 54,
                height: isMobile ? 44 : 54,
                backgroundColor: 'transparent',
                border: '2px solid white',
                transition: 'transform 150ms, background-color 150ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.08)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Next Project"
            >
              <ArrowRight size={22} strokeWidth={2.25} color="white" />
            </button>
          </div>
        </div>

        {/* Bottom-right CTA link */}
        <a
          href="#about"
          className="absolute bottom-16 right-4 sm:bottom-20 sm:right-10 flex items-center gap-2 sm:gap-3"
          style={{
            zIndex: 60,
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(20px, 4vw, 42px)',
            fontWeight: 400,
            color: 'white',
            opacity: 0.95,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            textTransform: 'uppercase',
            textDecoration: 'none',
            transition: 'opacity 200ms, transform 200ms',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.transform = 'translateX(4px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.95';
            e.currentTarget.style.transform = 'translateX(0)';
          }}
        >
          ABOUT ME
          <ArrowRight
            size={isMobile ? 20 : 28}
            strokeWidth={2.25}
            color="white"
          />
        </a>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce z-[60] pointer-events-none">
          <span className="text-[10px] text-white/50 uppercase tracking-widest mb-1">Scroll</span>
          <ArrowDown size={14} color="white" className="opacity-50" />
        </div>
      </div>
    </div>
  );
}
