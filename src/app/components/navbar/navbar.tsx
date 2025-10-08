import Link from "next/link";
import { Navlink } from "../navlink/navlink";

export function Navbar() {
  return (
    <nav className="flex justify-between text-amber-50 text-[20px] gap-[70px] font-tourney underline font-bold pt-5 bg-cyan-900 h-[70px] fixed w-full ">
      <div className="ml-20">
        <h1>Rega Giya Agum Fahrezi</h1>
      </div>
      <div className="flex">
        <ul className="flex items-center font-tourney text-amber-50 text-[18px] font-bold mb-5 mr-10 space-x-12 menu ">
          <li className="transition-transform hover:scale-110">
            <Link href="/" className="">
              HOME
            </Link>
          </li>
          <li className="transition-transform hover:scale-110">
            <a href="/about" className="menu-item">
              ABOUT
            </a>
          </li>
          <li className="transition-transform hover:scale-110">
            <a href="/skills" className="menu-item">
              SKILLS
            </a>
          </li>
          <li className="transition-transform hover:scale-110">
            <Link href="/portofolio" className="menu-item">
              PORTOFOLIO
            </Link>
          </li>
          <li className="transition-transform hover:scale-110">
            <Link href="/experience" className="menu-item">
              EXPERIENCE
            </Link>
          </li>
          <li className="transition-transform hover:scale-110">
            <a href="/testimonial" className="menu-item">
              TESTIMONIAL
            </a>
          </li>
          <li className="transition-transform hover:scale-110">
            <a href="/contact" className="menu-item">
              CONTACT ME
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
