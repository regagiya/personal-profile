export default function aboutPage() {
  return (
    <div className="h-screen bg-white pt-[100px]">
      <div>
        <div className="font-tourney flex justify-center font-bold text-4xl text-cyan-900 underline">
          <h1>About Me</h1>
        </div>
        <div className="flex mx-[300px] text-center mt-[50px] font-mono justify-center border-[] py-5 px-5 bg-cyan-900 text-xl shadow-2xl text-amber-50 transition-transform hover:scale-110 rounded-2xl">
          I’m a passionate Full Stack Web Developer with a strong focus on
          creating efficient, scalable, and user-centered web applications. My
          journey in web development began from a deep curiosity about how
          modern digital products are built — from elegant front-end interfaces
          to robust back-end systems. Over the years, I’ve worked on diverse
          projects, including personal websites, e-commerce platforms, and admin
          dashboards, which helped me develop a comprehensive understanding of
          both client-side and server-side development. I enjoy turning ideas
          into functional products that deliver real value to users.
        </div>
      </div>
      <div className="grid grid-cols-2 h-full place-items-center mt-[-200px]">
        <div className="text-2xl max-w-[500px] text-amber-50 border-[] font-mono py-5 px-5 bg-cyan-900 shadow-xl transition-transform hover:scale-110 rounded-2xl">
          Frontend: React, Next.js, TypeScript, Tailwind CSS, Redux Backend:
          Node.js, Express.js, RESTful APIs, MongoDB, PostgreSQL DevOps & Tools:
          Docker, GitHub Actions, AWS, Nginx, PM2 Other Skills: Git, CI/CD,
          UI/UX collaboration, SEO optimization, Agile workflow
        </div>
        <div className="text-2xl max-w-[500px] text-amber-50 border-[] font-mono py-5 px-5 bg-cyan-900 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
          Attention to Detail: Writing clean, maintainable code and focusing on
          user experience are my top priorities. Continuous Learning: I stay
          up-to-date with modern technologies and best practices to keep
          improving my craft.
        </div>
      </div>
    </div>
  );
}
