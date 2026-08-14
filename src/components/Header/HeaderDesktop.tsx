import Link from "next/link";
import Image from "next/image";

function HeaderDesktop() {
  return (
    <nav className="h-[90px] bg-white lg:pl-10 w-full flex items-center   z-50 ">
      <a
        target="_blank"
        href="https://clic.wikimedia.org.ar/"
        className="min-w-[150px]"
        rel="home"
      >
        <Image
          src="/wikimedia_arg.svg"
          alt="Wikimedia Argentina"
          height={0}
          width={250}
        />
      </a>

      <div className="h-full flex items-center lg:pl-10">
        <b className="text-2xl md:text-3xl lg:text-4xl font-bold text-black">
          Calculadora de propiedad intelectual
        </b>
      </div>
    </nav>
  );
}

export default HeaderDesktop;
