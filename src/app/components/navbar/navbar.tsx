import Link from "next/link";
import { Navlink } from "../navlink/navlink";

export function Navbar() {
  return (
    <nav className="flex justify-between text-amber-50 text-[20px] gap-[70px] font-tourney underline font-bold pt-[40px] bg-cyan-900 h-[100px] fixed w-full">
      <h1 className="ml-20">Rega Giya Agum Fahrezi</h1>
      <ul className="flex justify-end gap-20 mr-20">
        <Navlink linkHref="/" linkContent="Home" />
        <Navlink linkHref="/#About" linkContent="About" />
        <Navlink linkHref="/#Skills" linkContent="Skills" />
        <Navlink linkHref="/#Portofolio" linkContent="Portofolio" />
        <Navlink linkHref="/#Experience" linkContent="Experience" />
        <Navlink linkHref="/#Testimonial" linkContent="Testimonial" />
        <Navlink linkHref="/#Contact Me" linkContent="Contact Me" />
      </ul>
    </nav>
  );
}
