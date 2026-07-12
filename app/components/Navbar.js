import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "หน้าแรก", href: "/" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "เมนู", href: "/menu" },
  { label: "ติดต่อ", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#ead9c2]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-stone-800">
          <Image
            src="/blackncafe-logo.svg"
            alt="BlackNCafe logo"
            width={44}
            height={44}
            className="rounded-full"
          />
          <span>BlackNCafe</span>
        </Link>

        <nav className="hidden items-center gap-3 text-sm font-medium text-stone-600 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full border border-[#d8b08d] bg-white/70 px-4 py-2 transition duration-300 hover:-translate-y-1 hover:bg-[#7c4a2d] hover:text-white hover:shadow-md"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
