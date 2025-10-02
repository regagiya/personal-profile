import { Navbar } from "./components/navbar/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <section className="h-screen bg-white ">
        <div className="flex h-[calc(100%-100px)] justify-between">
          <div>
            <h1 className="font-tourney flex flex-col font-bold text-zinc-950 text-6xl ml-[50px] mt-[200px] font-bold underline">
              FullStack Web Development
            </h1>
            <p className="mt-[40px] max-w-[500px] ml-[50px] text-[20px] font-mono">
              Breaf introduction Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Numquam placeat quos, vel error itaque
              consequatur sapiente aliquid reprehenderit. A ex impedit repellat
              dolorum in maxime voluptate pariatur at qui unde.
            </p>
          </div>
          <div className="bg-amber-300 h-[600] w-[600] mt-[300px] shadow-2xl rounded-full relative">
            <Image
              src="/men.png"
              alt="profile"
              fill
              className="object-contain"
            />
          </div>
          <div className="flex items-end">
            <h2 className="font-tourney font-bold text-6xl text-zinc-950 ml-[80px] mb-[30px] font-extrabold underline">
              PERSONAL WEBSITE
            </h2>
          </div>
        </div>
      </section>
      <section id="About" className="h-screen bg-amber-300 pt-[100px]">
        <div>
          <div className="font-tourney flex justify-center font-bold text-6xl underline">
            <h1>About Me</h1>
          </div>
          <div className="flex mx-[300px] text-center mt-[50px] font-mono justify-center border-[] py-5 px-5 bg-cyan-900 text-2xl shadow-2xl text-amber-50 rounded-2xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
            quo rerum eos maxime temporibus dolores, eaque fugiat libero iste
            cumque esse omnis quod ab laborum doloremque? Inventore deleniti
            numquam harum! Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Quibusdam quo rerum eos maxime temporibus dolores, eaque
            fugiat libero iste cumque esse omnis quod ab laborum doloremque?
            Inventore deleniti
          </div>
        </div>
        <div className="grid grid-cols-2 h-full place-items-center mt-[-200px]">
          <div className="text-2xl max-w-[500px] text-amber-50 border-[] font-mono py-5 px-5 bg-cyan-900 shadow-2xl rounded-2xl">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure,
            voluptatibus. Accusamus quisquam necessitatibus aspernatur, facilis
            vitae, non saepe ipsum molestias recusandae a ab autem! Saepe quia
            neque quos dignissimos delectus?
          </div>
          <div className="text-2xl max-w-[500px] text-amber-50 border-[] font-mono py-5 px-5 bg-cyan-900 shadow-2xl rounded-2xl">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit
            placeat, laudantium quaerat et ut, ea qui nisi dignissimos culpa
            esse corporis incidunt? Dignissimos nam fuga distinctio consequuntur
            ex neque doloribus?
          </div>
        </div>
      </section>
      <section id="Skills" className="pt-[100px] bg-white">
        <h1 className="font-tourney font-bold text-6xl flex  justify-center underline">
          SKILLS
        </h1>
        <div className="h-screen  grid grid-cols-2 grid-rows-2">
          <div>
            <div className="text-3xl font-tourney ml-[20px] mt-[40px] underline">
              Front End Skill
            </div>
            <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl ">
              We are seeking a skilled Front-End Developer to join our team. The
              ideal candidate is passionate about creating intuitive,
              responsive, and visually appealing web applications that deliver
              exceptional user experiences.
              <ul className="list-disc list-outside">
                <li>RESPONSIBILITIES :</li>
                <li>
                  Develop and maintain user-facing features using modern
                  front-end technologies (HTML, CSS, JavaScript, and frameworks
                  such as React, Angular, or Vue).
                </li>
                <li>
                  Translate UI/UX design wireframes into high-quality code.
                </li>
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
                  Implement reusable components and maintain clean, efficient,
                  and well-documented code.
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
            <div className="text-3xl font-tourney mt-[40px] ml-[20px] underline">
              Backend Skill
            </div>
            <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
              We are looking for a talented Back-End Developer to join our team.
              The ideal candidate will be responsible for building and
              maintaining the server-side logic, databases, and APIs that power
              our web and mobile applications.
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
            <div className="text-3xl font-tourney mt-[40px] ml-[20px] underline">
              DevOps
            </div>
            <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Architecto, molestias provident molestiae reprehenderit eaque
              ratione repudiandae maxime voluptates ipsam et saepe impedit quia
              minima dolore soluta officiis doloribus officia modi.Lorem ipsum
              dolor sit amet consectetur, adipisicing elit. Sed, accusantium
              eligendi deserunt suscipit id eveniet nulla sequi? Maxime
              <ul>
                <li></li>
                <li></li>
              </ul>
            </div>
          </div>
          <div>
            <div className="text-3xl font-tourney mt-[40px] ml-[20px] underline">
              Tolls
            </div>
            <div className="mt-[20px] max-w-[800px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Repudiandae, quibusdam qui! Qui, incidunt? Voluptatem,
              consequuntur hic reprehenderit consectetur itaque qui doloremque
              esse molestiae delectus officia rerum, aliquam culpa amet ex?Lorem
              ipsum dolor sit amet consectetur, adipisicing elit. Sed,
              accusantium eligendi deserunt suscipit id eveniet nulla sequi?
            </div>
          </div>
        </div>
      </section>
      <section id="Portofolio" className="pt-[100px]">
        <div className="h-screen bg-amber-300 ">
          <h1 className="font-tourney font-bold text-6xl flex underline  justify-center">
            PORTOFOLIO
          </h1>
          <div className="h-screen grid grid-cols-3 grid-rows-2">
            <div>
              <div className="text-3xl font-tourney mt-[40px] flex justify-center underline">
                Description Project
              </div>
              <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Possimus non numquam blanditiis, eveniet ex accusantium corrupti
                quisquam est nulla dolores odio eius qui doloremque excepturi
                quod, similique expedita, nostrum illo.
              </div>
            </div>
            <div>
              <div className="text-3xl font-tourney mt-[40px] flex justify-center underline">
                <h1>Situation</h1>
              </div>
              <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Doloribus modi itaque, alias, quia corporis molestiae voluptas
                ducimus aperiam ipsa tempora tenetur nulla quidem iste animi
                iure magni sapiente architecto laboriosam.
              </div>
            </div>
            <div>
              <div className="text-3xl font-tourney mt-[40px] flex justify-center underline">
                <h1>Task</h1>
              </div>
              <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Unde
                tenetur ipsam labore et culpa accusantium repudiandae esse
                neque, vitae asperiores. Sunt quasi nostrum deserunt quidem
                placeat perferendis cumque nobis in!
              </div>
            </div>
            <div>
              <div className="text-3xl font-tourney  flex justify-center underline">
                <h1>Action</h1>
              </div>
              <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Cupiditate quaerat dolor facilis laudantium? Asperiores omnis
                cupiditate itaque, quo placeat possimus earum repudiandae
                suscipit beatae sequi nihil veniam saepe voluptatum quibusdam!
              </div>
            </div>
            <div>
              <div className="text-3xl font-tourney flex justify-center underline">
                <h1>Result</h1>
              </div>
              <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam
                quo porro ratione minima laudantium consectetur error! Ad porro,
                cumque, illo natus totam sequi, culpa eveniet itaque rerum
                reprehenderit blanditiis aliquid!
              </div>
            </div>
            <div>
              <div className="text-3xl font-tourney flex justify-center underline">
                <h1>Technology</h1>
              </div>
              <div className="mt-[40px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
                dolor ea non ratione distinctio unde necessitatibus totam
                nesciunt, deserunt illum nemo! Maxime ratione, velit dolorem
                enim ipsum magni dolorum natus.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="Experience" className="pt-[100px]">
        <div className="h-screen bg-white ">
          <h1 className="font-tourney font-bold text-6xl flex  justify-center underline">
            EXPERIENCE
          </h1>
          <h2 className="font-extrabold font-mono text-3xl flex justify-center mt-[50px] underline">
            6 years career as an electrical engineer
          </h2>

          <div className="text-2xl font-mono mt-[20px] ml-[50px] mr-[50px] max-w-full flex border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
            <p className="w-1/2">
              I have had a career for 6 years in a Japanese company as an
              electrical engineer engaged in international scale boiler
              fabrication, I started my career in 2019 until 2025, my main
              responsibility in that job is to ensure all work tools are in good
              condition and not in damaged condition, then the next
              responsibility is preventive work tools where I have to ensure
              that the tool is truly fit for use in accordance with the
              provisions that have been given by the company, the next
              responsibility is to correct all findings both when used and
              during preventive, and I will report all the results of my work to
              my leader and take action ordered by my leader
            </p>
            <div className="flex justify-items-end w-1/2 h-fit overflow-hidden ml-[150px] ">
              <Image
                className=" border object-fit rounded-4xl"
                src="/work.jpeg"
                alt="work"
                width={650}
                height={650}
              />
            </div>
          </div>
        </div>
      </section>
      <section id="Testimonial" className="pt-[100px]">
        <div className="h-screen bg-amber-300 ">
          <h1 className="font-tourney font-bold text-6xl flex  justify-center underline">
            Testimonial
          </h1>
          <div className="grid grid-cols-2 grid-rows-2 h-screen ">
            <div>
              <div className="mt-[100px] max-w-[500px] ml-[150px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                <Image src="/man.png" alt="man" width={50} height={50}></Image>
                <div className="font-bold">Rusdi :</div>
                Possimus non numquam blanditiis, eveniet ex accusantium corrupti
                quisquam est nulla dolores odio eius qui doloremque excepturi
                quod, similique expedita, nostrum illo.
              </div>
            </div>
            <div>
              <div className="mt-[120px] max-w-[500px] ml-[60px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                <Image
                  src="/woman.png"
                  alt="woman"
                  width={50}
                  height={50}
                ></Image>
                <div className="font-bold">Amelia :</div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Possimus non numquam blanditiis, eveniet ex accusantium corrupti
                quisquam est nulla dolores odio eius qui doloremque excepturi
                quod, similique expedita, nostrum illo.
              </div>
            </div>
            <div>
              <div className="mt-[40px] max-w-[500px] ml-[100px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                <Image
                  src="/womanw.png"
                  alt="woman"
                  height={50}
                  width={50}
                ></Image>
                <div className="font-bold">Bunga :</div>
                Possimus non numquam blanditiis, eveniet ex accusantium corrupti
                quisquam est nulla dolores odio eius qui doloremque excepturi
                quod, similique expedita, nostrum illo.
              </div>
            </div>
            <div>
              <div className="mt-[70px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl">
                <Image src="/mann.png" alt="men" height={50} width={50}></Image>
                <div className="font-bold">Mad beton :</div>
                Possimus non numquam blanditiis, eveniet ex accusantium corrupti
                quisquam est nulla dolores odio eius qui doloremque excepturi
                quod, similique expedita, nostrum illo.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="Contact Me" className="pt-[100px]">
        <div className="h-screen bg-white ">
          <h1 className="font-tourney font-bold text-6xl flex  justify-center underline">
            Please Contact Me Here
          </h1>
          <div className="font-tourney text-4xl underline">
            <div className="flex justify-center border-[20px] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl mt-[50px]">
              <Image
                src="/mail.png"
                alt="email"
                width={50}
                height={50}
                className="mr-[10px]"
              ></Image>
              Email : Regagiya@gmail.com
            </div>
            <div className="flex justify-center border-[20px] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl mt-[50px]">
              <Image
                src="/whatsapp.png"
                alt="whatsapp"
                width={50}
                height={50}
                className="mr-[10px]"
              ></Image>
              Whatsapp : 0851-7331-9951
            </div>
            <div className="flex justify-center border-[20px] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl mt-[50px]">
              <Image
                src="/linkedin_.png"
                alt="linked/Users/user/Downloads/linkedin_2582575.png"
                width={50}
                height={50}
                className="mr-[10px]"
              ></Image>
              Linkedin : Regagiya
            </div>
            <div className="flex justify-center border-[20px] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl mt-[50px]">
              <Image
                src="/instagram.png"
                alt="instagram"
                width={50}
                height={50}
                className="mr-[10px]"
              ></Image>
              Instagram : Estehmasnissanget
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
