import Image from "next/image";

export default function experiencePage() {
  return (
    <section id="Experience" className="pt-[100px]">
      <div className="h-screen bg-white ">
        <h1 className="font-tourney font-bold text-4xl flex text-cyan-900  justify-center underline">
          EXPERIENCE
        </h1>
        <h2 className="font-extrabold font-mono text-2xl flex justify-center mt-[50px] text-cyan-900  underline">
          6 years career as an electrical engineer
        </h2>

        <div className="text-xl font-mono mt-[20px] ml-[50px] mr-[50px] max-w-full flex border-[] py-5 px-5 bg-white text-cyan-900 shadow-2xl rounded-2xl">
          <p className="w-1/2">
            I have had a career for 6 years in a Japanese company as an
            electrical engineer engaged in international scale boiler
            fabrication, I started my career in 2019 until 2025, my main
            responsibility in that job is to ensure all work tools are in good
            condition and not in damaged condition, then the next responsibility
            is preventive work tools where I have to ensure that the tool is
            truly fit for use in accordance with the provisions that have been
            given by the company, the next responsibility is to correct all
            findings both when used and during preventive, and I will report all
            the results of my work to my leader and take action ordered by my
            leader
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
  );
}
