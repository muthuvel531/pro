const CREATIVE_SKILLS = [
  { name: 'HTML', level: '92%' },
  { name: 'CSS', level: '80%' },
  { name: 'JavaScript', level: '50%' },
  { name: 'Firebase', level: '70%' },
];

const DEV_SKILLS = [
  { name: 'Python', level: '90%' },
  { name: 'Java', level: '70%' },
  { name: 'React', level: '50%' },
  { name: 'C++', level: '70%' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-neutral-900 text-white relative overflow-hidden border-t border-neutral-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-purple-400 text-xs font-bold uppercase tracking-widest bg-purple-500/10 px-3 py-1 rounded-full">
            Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 uppercase tracking-tight" style={{ fontFamily: "'Anton', sans-serif" }}>
            My Skill <span className="text-purple-400">Matrix</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            A breakdown of my professional capabilities spanning frontend development, backend logic, and core programming languages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 sm:gap-16">
          {/* Creative Column */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold uppercase tracking-wider text-purple-400 border-b border-purple-500/20 pb-2 mb-6">
              Creative &amp; Artistry
            </h3>
            {CREATIVE_SKILLS.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-neutral-300">{skill.name}</span>
                  <span className="font-mono text-purple-400">{skill.level}</span>
                </div>
                <div className="h-2 w-full bg-neutral-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-1000"
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Dev Column */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold uppercase tracking-wider text-orange-400 border-b border-orange-500/20 pb-2 mb-6">
              Code &amp; Systems
            </h3>
            {DEV_SKILLS.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-neutral-300">{skill.name}</span>
                  <span className="font-mono text-orange-400">{skill.level}</span>
                </div>
                <div className="h-2 w-full bg-neutral-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full transition-all duration-1000"
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Cloud */}
        {/* <div className="mt-16 bg-neutral-950 p-6 sm:p-8 rounded-2xl border border-white/5 text-center">
          <h4 className="text-xs font-semibold tracking-widest text-neutral-500 uppercase mb-4">
            Additional Tools &amp; Technologies
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {['Git', 'GitHub', 'Node.js', ].map((tech, idx) => (
              <span
                key={idx}
                className="text-xs px-3.5 py-1.5 bg-neutral-900 border border-white/5 hover:border-white/20 rounded-lg text-neutral-300 font-mono transition-colors hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
