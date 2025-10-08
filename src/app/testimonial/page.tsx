import Image from "next/image";

export default function testimonialPage() {
  return (
    <main className="h-screen bg-white">
      <div className=" font-tourney font-bold text-4xl flex justify-center text-cyan-900  underline">
        <h1 className="mt-25">Testimonial</h1>
      </div>
      <div className="grid grid-cols-2 grid-rows-2 h-screen ">
        <div>
          <div className="mt-[100px] max-w-[500px] ml-[150px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl transition-transform hover:scale-105">
            <Image src="/man.png" alt="man" width={50} height={50}></Image>
            <div className="font-bold">Rusdi :</div>
            “Working with Rega Giya has been a game-changer for our team. Their
            ability to seamlessly bridge frontend and backend development is
            impressive. They not only write clean, efficient code but also
            understand how to deliver user-focused solutions. Reliable, fast,
            and truly professional.”
          </div>
        </div>
        <div>
          <div className="mt-[120px] max-w-[500px] ml-[60px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl transition-transform hover:scale-105">
            <Image src="/woman.png" alt="woman" width={50} height={50}></Image>
            <div className="font-bold">Amelia :</div>
            “I hired Rega Giya to build our company’s web platform, and the
            results exceeded my expectations. They delivered on time,
            communicated clearly throughout the process, and implemented
            features that significantly improved our workflow. Highly recommend
            for any full stack project.”
          </div>
        </div>
        <div>
          <div className="mt-[40px] max-w-[500px] ml-[100px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl transition-transform hover:scale-105">
            <Image src="/womanw.png" alt="woman" height={50} width={50}></Image>
            <div className="font-bold">Bunga :</div>
            “What I admire most about [Your Name] is their problem-solving
            mindset. Whenever we faced complex API integrations or performance
            bottlenecks, they always found elegant and scalable solutions. A
            great teammate who’s always ready to help.”
          </div>
        </div>
        <div>
          <div className="mt-[50px] max-w-[500px] ml-[20px] font-mono border-[] py-5 px-5 bg-cyan-900 text-amber-50 shadow-2xl rounded-2xl transition-transform hover:scale-105">
            <Image src="/mann.png" alt="men" height={50} width={50}></Image>
            <div className="font-bold">Mad beton :</div>
            “Rega Giya is one of those rare developers who understand both the
            technical and business sides of a project. Their full stack
            expertise helped us go from idea to launch in record time. Their
            passion, attention to detail, and ownership of the project truly
            stand out.”
          </div>
        </div>
      </div>
    </main>
  );
}
