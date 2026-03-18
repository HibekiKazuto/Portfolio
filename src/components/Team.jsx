// ============================================================
// FILE: Team.jsx
// KAAM: Team section — sabhi 5 members ki details dikhata hai
// MEMBERS:
//   Frontend → Harsh, Deepak Pandey
//   Backend  → Akash, Adyut
//   UI/UX    → Khushveer
// ============================================================

// Team members ka data — naam, role, department, skills, photo
const TEAM = [
  {
    name: "Harsh",
    role: "Frontend Developer",
    department: "Frontend",
    bio: "React specialist with a keen eye for responsive design and smooth animations.",
    skills: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    // Unsplash se real photo
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80",
    // department ka color
    color: "from-[#00F5FF] to-[#0080ff]",
    borderColor: "border-[#00F5FF]/30",
    tagColor: "bg-[#00F5FF]/10 text-[#00F5FF] border-[#00F5FF]/20",
  },
  {
    name: "Deepak Pandey",
    role: "Frontend Developer",
    department: "Frontend",
    bio: "Expert in building pixel-perfect UI components and interactive user experiences.",
    skills: ["React", "Next.js", "CSS", "TypeScript"],
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    color: "from-[#00F5FF] to-[#0080ff]",
    borderColor: "border-[#00F5FF]/30",
    tagColor: "bg-[#00F5FF]/10 text-[#00F5FF] border-[#00F5FF]/20",
  },
  {
    name: "Akash",
    role: "Backend Developer",
    department: "Backend",
    bio: "Node.js expert who builds scalable REST APIs and manages complex databases.",
    skills: ["Node.js", "Express", "MongoDB", "REST API"],
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    color: "from-[#7C3AED] to-[#a855f7]",
    borderColor: "border-[#7C3AED]/30",
    tagColor: "bg-[#7C3AED]/10 text-[#a855f7] border-[#7C3AED]/20",
  },
  {
    name: "Adyut",
    role: "Backend Developer",
    department: "Backend",
    bio: "Specializes in database architecture, server optimization and secure authentication.",
    skills: ["Node.js", "MongoDB", "JWT", "Docker"],
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    color: "from-[#7C3AED] to-[#a855f7]",
    borderColor: "border-[#7C3AED]/30",
    tagColor: "bg-[#7C3AED]/10 text-[#a855f7] border-[#7C3AED]/20",
  },
  {
    name: "Khushveer",
    role: "UI/UX Designer",
    department: "UI/UX",
    bio: "Creative designer who crafts beautiful, intuitive interfaces with Figma and user research.",
    skills: ["Figma", "Prototyping", "User Research", "Design Systems"],
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
    color: "from-[#f43f5e] to-[#fb923c]",
    borderColor: "border-[#f43f5e]/30",
    tagColor: "bg-[#f43f5e]/10 text-[#f43f5e] border-[#f43f5e]/20",
  },
];

// Department badge colors
const DEPT_COLORS = {
  Frontend: "bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20",
  Backend:  "bg-[#7C3AED]/10 text-[#a855f7] border border-[#7C3AED]/20",
  "UI/UX":  "bg-[#f43f5e]/10 text-[#f43f5e] border border-[#f43f5e]/20",
};

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">
            The People
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Meet Our Team</h2>
          <p className="text-white/40 mt-4 text-sm max-w-md mx-auto leading-relaxed">
            5 passionate people, 3 departments — one shared goal: build exceptional digital products.
          </p>
        </div>

        {/* Department Legend */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {Object.entries(DEPT_COLORS).map(([dept, cls]) => (
            <span key={dept} className={`text-xs font-bold px-4 py-1.5 rounded-full ${cls}`}>
              {dept}
            </span>
          ))}
        </div>

        {/* Team Grid */}
        {/* grid-cols-1 md:grid-cols-2 lg:grid-cols-3 → responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            // group → hover effects ke liye
            // borderColor → department ke hisaab se alag border
            <div
              key={member.name}
              className={`group bg-white/[0.03] border ${member.borderColor} hover:bg-white/[0.06] rounded-2xl overflow-hidden transition-all duration-300`}
            >
              {/* Member Photo */}
              {/* h-56 → fixed height photo area */}
              {/* overflow-hidden → zoom effect clip hoga */}
              <div className="h-56 overflow-hidden relative">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient overlay — neeche se fade hota hai */}
                <div className={`absolute inset-0 bg-gradient-to-t from-[#070711] via-transparent to-transparent`} />

                {/* Department badge — photo ke upar right corner mein */}
                <div className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full ${DEPT_COLORS[member.department]}`}>
                  {member.department}
                </div>
              </div>

              {/* Member Info */}
              <div className="p-6">
                {/* Name + Role */}
                <h3 className="text-white font-black text-xl mb-1">{member.name}</h3>
                {/* gradient role text */}
                <p className={`text-sm font-bold bg-gradient-to-r ${member.color} bg-clip-text text-transparent mb-3`}>
                  {member.role}
                </p>
                {/* Bio */}
                <p className="text-white/50 text-sm leading-relaxed mb-4">{member.bio}</p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs px-2 py-1 rounded-md border ${member.tagColor}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stat bar */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { val: "2",  label: "Frontend Devs" },
            { val: "2",  label: "Backend Devs" },
            { val: "1",  label: "UI/UX Designer" },
          ].map((s) => (
            <div key={s.label} className="text-center bg-white/[0.03] border border-white/10 rounded-xl py-4">
              <p className="text-2xl font-black bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">{s.val}</p>
              <p className="text-xs text-white/40 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
