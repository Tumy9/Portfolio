import React from 'react';

const Portfolio = () => {
  
  const projects = [
    {
      title: "Rody application",
      image: "image/Project1.png",
    },
    {
      title: "Web application",
      image: "image/Project2.jpg",
    }
  ];

  // ข้อมูลทักษะ
  const skills = ["Figma", "UX/UI", "HTML5 & CSS3", "JavaScript", "Tailwind", "SQL"];

  return (
    <div className="text-white bg-[#0a0f1a] min-h-screen font-sans">
      
      {/* NAVIGATION */}
      <nav className="fixed w-full z-50 bg-[#0a0f1a]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="text-cyan-400 font-bold text-xl uppercase tracking-tighter">
            DEV PORTFOLIO
          </div>
          <div className="hidden md:flex gap-8">
            {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm hover:text-cyan-400 transition"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative">
        
        {/* HERO */}
        <section id="home" className="h-screen flex flex-col justify-center items-center px-6 text-center">
          <img 
            src="image/sunset-wallpaper-free-image.webp" 
            alt="Profile" 
            className="w-[300px] h-[300px] rounded-full mb-6 border-4 border-cyan-400 object-cover shadow-[0_0_20px_rgba(34,211,238,0.3)]" 
          />
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Teetat Sangarun</h1>
          <p className="max-w-xl text-gray-400 mb-8 text-lg">UX/UI Designer & Frontend Developer</p>
          <a href="#projects" className="bg-cyan-500 px-8 py-3 rounded-full font-bold hover:bg-cyan-600 transition shadow-lg shadow-cyan-500/20">
            View Work
          </a>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-32 px-6 bg-slate-900/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-cyan-500 pl-4">About Me</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              เป็นผู้ที่มีความสนใจงานด้าน UX/UI และการพัฒนา ซึ่งมุ่งเน้นการสร้างประสบการณ์ดิจิทัล 
              ตั้งแต่การสร้างแนวคิดใน Figma ไปจนถึงการพัฒนาด้วย HTML5, CSS3 และ JavaScript
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">My Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {projects.map((project, index) => (
                <div key={index} className="bg-slate-800 p-1 rounded-2xl border border-white/5 overflow-hidden group">
                  <div className="overflow-hidden rounded-xl">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition duration-500" 
                    />
                  </div>
                  <h3 className="px-4 py-4 font-bold">{project.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-32 px-6 bg-slate-900/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">Skills & Tools</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.map((skill) => (
                <span 
                  key={skill} 
                  className="px-6 py-2 bg-slate-800 rounded-full border border-cyan-500/30 hover:border-cyan-400 transition cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Contact</h2>
            <p className="text-gray-400 mb-10 text-lg">หากคุณมีโปรเจกต์ที่น่าสนใจ สามารถติดต่อผมได้</p>
            <a 
              href="mailto:teetat-s@rmutp.ac.th" 
              className="text-2xl md:text-3xl font-bold text-cyan-400 hover:text-white transition underline underline-offset-8 decoration-cyan-500/50"
            >
              teetat-s@rmutp.ac.th
            </a>
          </div>
        </section>

        <footer className="py-10 text-center text-gray-600 border-t border-white/5">
          © {new Date().getFullYear()} Portfolio
        </footer>

      </main>
    </div>
  );
};

export default Portfolio;