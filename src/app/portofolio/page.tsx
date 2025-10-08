export default function portofolioPage() {
  return (
    <section className="pt-[100px]">
      <div className="h-screen bg-white">
        <h1 className="font-tourney font-bold text-4xl text-cyan-900 flex underline  justify-center">
          PORTOFOLIO
        </h1>
        <div className="h-screen grid grid-cols-3 grid-rows-2">
          <div>
            <div className="text-3xl font-tourney mt-[40px] flex text-cyan-900 justify-center underline">
              Description Project
            </div>
            <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
              This project is a fully responsive personal portfolio website
              built to showcase my work as a Full Stack Developer. It highlights
              my professional experience, technical skills, and featured
              projects in an elegant, fast, and user-friendly interface. The
              website is designed with a modern aesthetic, featuring smooth
              animations, dark/light mode, and optimized performance using
              Next.js and Tailwind CSS. It includes dedicated sections for
              About, Skills, Projects, and Contact, along with dynamic metadata
              for SEO optimization.
            </div>
          </div>
          <div>
            <div className="text-3xl font-tourney mt-[40px] flex text-cyan-900 justify-center underline">
              <h1>Situation</h1>
            </div>
            <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
              As a Full Stack Developer, I wanted to build a personal portfolio
              website to showcase my technical expertise, professional
              experience, and development projects in a clean and interactive
              way. The goal was to create a fast, responsive, and modern website
              that reflects my skills and personal branding.
            </div>
          </div>
          <div>
            <div className="text-3xl font-tourney mt-[40px] flex justify-center text-cyan-900 underline">
              <h1>Task</h1>
            </div>
            <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
              My main objectives were to design and develop a portfolio site
              that highlights my work, integrates smooth animations, supports
              dark/light modes, and provides an easy way for potential clients
              or employers to contact me. I also aimed to optimize SEO and site
              performance to ensure strong online visibility.
            </div>
          </div>
          <div>
            <div className="text-3xl font-tourney  flex justify-center text-cyan-900 underline">
              <h1>Action</h1>
            </div>
            <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
              I built the project using Next.js for server-side rendering and
              React for building reusable UI components. The UI was styled using
              Tailwind CSS, ensuring responsive design across all screen sizes.
              For deployment, I used Vercel, which allowed continuous
              integration and automatic updates.
            </div>
          </div>
          <div>
            <div className="text-3xl font-tourney flex  justify-center text-cyan-900 underline">
              <h1>Technology</h1>
            </div>
            <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
              Technologies: Next.js, React, TypeScript, Tailwind CSS, Node.js,
              Vercel
            </div>
          </div>
          <div>
            <div className="text-3xl font-tourney flex justify-center text-cyan-900 underline">
              <h1>Result</h1>
            </div>
            <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
              The portfolio successfully increased engagement with recruiters
              and clients, leading to multiple freelance project opportunities
              within the first two months. The site achieved a Google Lighthouse
              performance score of 98/100 and received positive feedback for its
              clean design and seamless navigation.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
