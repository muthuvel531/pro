// import { Sparkles, Terminal, Palette, Box } from 'lucide-react';
import { Sparkles, Terminal, Box } from 'lucide-react';
export default function About() {
  return (
    <section id="about" className="py-24 bg-neutral-950 text-white relative overflow-hidden border-t border-neutral-900">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 text-xs font-bold uppercase tracking-widest bg-orange-500/10 px-3 py-1 rounded-full">
            Who I Am
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 uppercase tracking-tight" style={{ fontFamily: "'Anton', sans-serif" }}>
            Muthu Vel <span className="text-orange-500">&amp;</span> BCA Student
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            I am Muthu Vel, a BCA Student. I enjoy learning new skills, solving problems, and working on projects that challenge me to grow both personally and professionally.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Visual card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
            <div className="relative bg-neutral-900 p-8 sm:p-10 rounded-2xl border border-white/5 flex flex-col justify-between min-h-[350px]">
              <div>
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 mb-6">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-3 uppercase font-mono tracking-wider">CREATIVE PHILOSOPHY</h3>
                <p className="text-neutral-300 text-sm leading-relaxed mb-4">
                  "Web design doesn't have to be flat or boring." I focus on building sites that utilize lighting, depth, physics, and smooth micro-animations to keep users engaged and delighted.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between text-xs text-neutral-400 font-mono">
                <span>// SCULPTING IN BLENDER</span>
                <span>// CODING IN REACT</span>
              </div>
            </div>
          </div>

          {/* Details list */}
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-neutral-900 border border-white/10 rounded-xl flex items-center justify-center text-neutral-300">
                <Box size={20} />
              </div>
              <div>
                <h4 className="text-lg font-bold uppercase tracking-wider text-orange-400">
                  Web sites 
                </h4>

                <p className="text-neutral-400 text-xs sm:text-sm mt-1 leading-relaxed">
                  Designing modern web applications with responsive UI/UX experiences,
                  interactive dashboards, and optimized front-end performance. Creating
                  high-quality digital materials, assets, and visual components tailored
                  for scalable and real-time web platforms.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-neutral-900 border border-white/10 rounded-xl flex items-center justify-center text-neutral-300">
                <Terminal size={20} />
              </div>
              <div>
                <h4 className="text-lg font-bold uppercase tracking-wider text-green-400">Creative Frontend Dev</h4>
                <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                  Crafting highly responsive platforms with React, Next.js, and TypeScript, optimized with modern toolchains like Vite and custom WebGL scripts.
                </p>
              </div>
            </div>

            {/* <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-neutral-900 border border-white/10 rounded-xl flex items-center justify-center text-neutral-300">
                <Palette size={20} />
              </div>
              <div>
                <h4 className="text-lg font-bold uppercase tracking-wider text-purple-400">UI/UX &amp; Micro-animations</h4>
                <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                  Focusing on user flow, clean font hierarchy, glassmorphism aesthetics, custom color palettes, and interactive transitions.
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
