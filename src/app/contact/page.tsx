import Image from "next/image";

export default function contactPage() {
  return (
    <section className="pt-[250px]">
      <div className="h-screen bg-white ">
        <h1 className="font-tourney font-bold text-3xl flex text-cyan-900  justify-center underline">
          Please Contact Me Here
        </h1>
        <div className="font-tourney text-2xl underline">
          <div className="flex justify-center py-5 px-5 text-cyan-900 mt-[50px]">
            <Image
              src="/mail.png"
              alt="email"
              width={30}
              height={30}
              className="mr-[10px]"
            ></Image>
            Email : Regagiya@gmail.com
          </div>
          <div className="flex justify-center py-5 px-5 text-cyan-900 mt-[50px]">
            <Image
              src="/whatsapp.png"
              alt="whatsapp"
              width={30}
              height={30}
              className="mr-[10px]"
            ></Image>
            Whatsapp : 0851-7331-9951
          </div>
          <div className="flex justify-center py-5 px-5 text-cyan-900 mt-[50px]">
            <Image
              src="/linkedin_.png"
              alt="linked/Users/user/Downloads/linkedin_2582575.png"
              width={30}
              height={30}
              className="mr-[10px]"
            ></Image>
            Linkedin : Regagiya
          </div>
          <div className="flex justify-center py-5 px-5 text-cyan-900 mt-[50px]">
            <Image
              src="/instagram.png"
              alt="instagram"
              width={30}
              height={30}
              className="mr-[10px]"
            ></Image>
            Instagram : Estehmanissanget
          </div>
        </div>
      </div>
    </section>
  );
}
