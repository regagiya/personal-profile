import { Navbar } from "./components/navbar/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <section className="h-screen bg-white ">
        <div className="flex h-[calc(100%-100px)] justify-between">
          <div>
            <h1 className="font-tourney flex flex-col text-6xl ml-[50px] mt-[200px] font-bold text-cyan-900 underline">
              FullStack Web Development
            </h1>
            <p className="mt-[40px] max-w-[500px] ml-[50px] text-[20px] text-cyan-900 font-mono">
              Building modern, scalable, and high-performance web applications
              that connect ideas to real-world solutions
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
            <h2 className="font-tourney text-6xl text-cyan-900 ml-[80px] mb-[30px] font-extrabold underline">
              PERSONAL WEBSITE
            </h2>
          </div>
        </div>
      </section>
    </main>
  );
}
