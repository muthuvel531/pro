import { Calendar } from 'lucide-react';
const EXPERIENCES = [
 {
  role: 'Frontend Developer',
  description: 'Creating dynamic and user-friendly web interfaces with modern frontend technologies and responsive design principles.',
  type: 'work',
},
  {
   
  role: 'Web Developer',
  description: 'Creating dynamic and responsive web applications using modern frontend and backend technologies.',
  type: 'work',

  },
  // {
  //   role: 'Web Developer',
  //   company: 'Startup Lab',
  //   // duration: '2019 - 2022',
  //   description: 'Focused on creating responsive web applications, optimizing performance, and implementing core web technologies (HTML/CSS/JS).',
  //   type: 'work',
  // },
];

export default function Timeline() {
  return (
    <section id="experience" className="py-24 bg-neutral-900 text-white relative overflow-hidden border-t border-neutral-950">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 text-xs font-bold uppercase tracking-widest bg-orange-500/10 px-3 py-1 rounded-full">
            History
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 uppercase tracking-tight" style={{ fontFamily: "'Anton', sans-serif" }}>
            Experience &amp; <span className="text-orange-500">Journey</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            A review of my academic foundations and professional creative contributions.
          </p>
        </div>

        {/* Timeline Line */}
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-neutral-800" />

          {/* Cards */}
          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="relative flex flex-col sm:flex-row items-start sm:justify-between group">
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-[7px] w-[16px] h-[16px] rounded-full bg-neutral-950 border-4 border-orange-500 group-hover:scale-125 transition-transform duration-200 z-10" />

                  {/* Left Side Content (Desktop Only) */}
                  <div className={`hidden sm:block w-[45%] text-right pr-8 ${isEven ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <span className="text-xs font-semibold text-orange-500 tracking-wider flex items-center justify-end gap-1.5 font-mono mb-2">
                      <Calendar size={12} />
                      {/* {exp.duration} */}
                    </span>
                    <h3 className="text-xl font-bold uppercase tracking-wider">{exp.role}</h3>
                    {/* <h4 className="text-neutral-400 text-sm font-medium mt-1">{exp.company}</h4> */}
                    <p className="text-neutral-400 text-xs mt-3 leading-relaxed">{exp.description}</p>
                  </div>

                  {/* Right Side Content (Desktop Only) */}
                  <div className={`hidden sm:block w-[45%] text-left pl-8 ${!isEven ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <span className="text-xs font-semibold text-orange-500 tracking-wider flex items-center gap-1.5 font-mono mb-2">
                      <Calendar size={12} />
                      {/* {exp.duration} */}
                    </span>
                    <h3 className="text-xl font-bold uppercase tracking-wider">{exp.role}</h3>
                    {/* <h4 className="text-neutral-400 text-sm font-medium mt-1">{exp.company}</h4> */}
                    <p className="text-neutral-400 text-xs mt-3 leading-relaxed">{exp.description}</p>
                  </div>

                  {/* Mobile Content Only (Always displays left-indented) */}
                  <div className="sm:hidden pl-10 space-y-2">
                    <span className="text-xs font-semibold text-orange-500 tracking-wider flex items-center gap-1.5 font-mono">
                      <Calendar size={12} />
                      {/* {exp.duration} */}
                    </span>
                    <h3 className="text-lg font-bold uppercase tracking-wider">{exp.role}</h3>
                    {/* <h4 className="text-neutral-300 text-xs font-medium">{exp.company}</h4> */}
                    <p className="text-neutral-400 text-xs leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
