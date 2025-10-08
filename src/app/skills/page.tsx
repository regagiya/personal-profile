export default function skillPage() {
  return (
    <section id="Skills" className="pt-[100px] bg-white">
      <h1 className="font-tourney font-bold text-4xl text-cyan-900 flex justify-center underline">
        SKILLS
      </h1>
      <div className="h-screen  grid grid-cols-2 grid-rows-2">
        <div>
          <div className="text-2xl font-tourney ml-[20px] mt-[40px] underline">
            Front End Skill
          </div>
          <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl ">
            We are seeking a skilled Front-End Developer to join our team. The
            ideal candidate is passionate about creating intuitive, responsive,
            and visually appealing web applications that deliver exceptional
            user experiences.
            <ul className="list-disc list-outside">
              <li>RESPONSIBILITIES :</li>
              <li>
                Develop and maintain user-facing features using modern front-end
                technologies (HTML, CSS, JavaScript, and frameworks such as
                React, Angular, or Vue).
              </li>
              <li>Translate UI/UX design wireframes into high-quality code.</li>
              <li>
                Optimize web applications for maximum speed, scalability, and
                responsiveness
              </li>
              <li>
                Ensure cross-browser, cross-platform, and cross-device
                compatibility.
              </li>
              <li>
                Collaborate with back-end developers, designers, and product
                managers to deliver seamless user experiences.
              </li>
              <li>
                Implement reusable components and maintain clean, efficient, and
                well-documented code.
              </li>
              <li>Troubleshoot, debug, and improve existing applications.</li>
              <li>
                Stay up to date with emerging front-end technologies and
                industry best practices.
              </li>
            </ul>
          </div>
        </div>
        <div>
          <div className="text-2xl font-tourney mt-[40px] ml-[20px] underline">
            Backend Skill
          </div>
          <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
            We are looking for a talented Back-End Developer to join our team.
            The ideal candidate will be responsible for building and maintaining
            the server-side logic, databases, and APIs that power our web and
            mobile applications.
            <ul className="list-disc list-outside">
              <li>RESPONSIBILITIES :</li>
              <li>
                Design, develop, and maintain server-side applications, APIs,
                and services.
              </li>
              <li>
                Build and manage databases, ensuring data integrity, security,
                and scalability.
              </li>
              <li>
                Collaborate with front-end developers to integrate user-facing
                elements with server-side logic.
              </li>
              <li>
                Optimize applications for performance, security, and
                reliability.
              </li>
              <li>Troubleshoot, debug, and upgrade existing systems</li>
              <li>
                Implement best practices in coding standards, testing, and
                deployment.
              </li>
              <li>
                Stay updated with new back-end technologies, frameworks, and
                industry trends.
              </li>
            </ul>
          </div>
        </div>
        <div>
          <div className="text-2xl font-tourney mt-[40px] ml-[20px] underline">
            DevOps
          </div>
          <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
            I use modern DevOps tools and cloud solutions to streamline
            development and deployment. My workflow includes Docker, GitHub
            Actions, AWS, and Nginx for reliable CI/CD pipelines, automated
            deployments, and scalable application delivery.
          </div>
        </div>
        <div>
          <div className="text-2xl font-tourney mt-[40px] ml-[20px] underline">
            Tolls
          </div>
          <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl transition-transform hover:scale-110 rounded-2xl">
            “I leverage tools like Docker, GitHub Actions, AWS, Nginx, and PM2
            to automate CI/CD workflows, optimize deployments, and maintain
            scalable full stack applications.”
          </div>
        </div>
      </div>
    </section>
  );
}
