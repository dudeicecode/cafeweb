import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="px-6 pt-20 pb-0 lg:px-8 lg:pt-24 lg:pb-0">
      <div
        className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2rem] border border-[#e8d2bc] bg-cover bg-center p-8 shadow-[0_25px_80px_-30px_rgba(124,74,45,0.45)] lg:grid-cols-[1.1fr_0.9fr] lg:p-12"
        style={{
          backgroundImage: "linear-gradient(rgba(20,14,10,0.45), rgba(20,14,10,0.45)), url('/ice.png')",
        }}
      >
        <div className="flex flex-col gap-6">
          <div className="w-full max-w-[260px] overflow-hidden rounded-[1.5rem] border border-[#e7cfb0] bg-white/80 p-4 shadow-lg">
            <img
              src="/cat2.gif"
              alt="Cat2 GIF"
              className="h-40 w-full rounded-[1.2rem] object-cover"
            />
          </div>

          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">
              กาแฟ freshly brewed • สถานที่ชิล • เมนูพิเศษประจำวัน
            </p>
            <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              เริ่มต้นวันของคุณด้วยแก้วกาแฟอุ่น ๆ และรอยยิ้มที่ชื่นใจ
            </h1>
            <p className="mt-6 text-lg leading-8 text-stone-100">
              BlackNCafe นำเสนอกาแฟคั่วสด เครื่องดื่มอร่อย และพื้นที่นั่งชิล ๆ สำหรับทำงาน อ่านหนังสือ หรือพบปะเพื่อนฝูง
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="rounded-full bg-[#7c4a2d] px-6 py-3 font-semibold text-white transition hover:bg-[#5f351f]"
              >
                ดูเมนู
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-white/50 bg-white/90 px-6 py-3 font-semibold text-stone-800 transition hover:border-[#7c4a2d] hover:text-[#7c4a2d]"
              >
                เรียนรู้เพิ่มเติม
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-[#e7cfb0] bg-white/80 p-6 shadow-lg">
          <div className="rounded-[1.25rem] bg-[#7c4a2d] p-6 text-white">
            <p className="text-sm uppercase tracking-[0.3em] text-[#f6d7ba]">เมนูแนะนำวันนี้</p>
            <h2 className="mt-3 text-2xl font-bold">Matcha Latte</h2>
            <p className="mt-3 text-sm leading-7 text-[#fce8d3]">
              ชาเขียวญี่ปุ่นเข้มข้น ผสานกับนมอ่อนนุ่ม และฟองนมเนียนนุ่มให้ความรู้สึกชิล ๆ เหมือนพักผ่อนแบบละมุนละไม.
            </p>
          </div>
          <div className="mt-4 grid gap-3 text-center md:grid-cols-3">
            <Link
              href="/menu"
              className="rounded-2xl bg-[#fdf6eb] p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#fff7ea] hover:shadow-lg"
            >
              <p className="text-xl font-bold text-stone-900">6+</p>
              <p className="text-sm text-stone-600">ตัวเลือกกาแฟ</p>
            </Link>
            <Link
              href="/contact"
              className="rounded-2xl bg-[#fdf6eb] p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#fff7ea] hover:shadow-lg"
            >
              <p className="text-xl font-bold text-stone-900">7am</p>
              <p className="text-sm text-stone-600">เปิดบริการ</p>
            </Link>
            <Link
              href="/about"
              className="rounded-2xl bg-[#fdf6eb] p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#fff7ea] hover:shadow-lg"
            >
              <p className="text-xl font-bold text-stone-900">6.7</p>
              <p className="text-sm text-stone-600">คะแนนรีวิว</p>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 mb-8 flex max-w-6xl justify-center">
        <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">เมนูแนะนำ</h2>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap gap-4">
        <div className="group flex-1 overflow-hidden rounded-[1.5rem] border border-[#d8b08d] bg-[#f7ebdc] p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <img src="/1.jpg" alt="Menu showcase 1" className="h-40 w-full rounded-[1.2rem] object-cover" />
        </div>
        <div className="group flex-1 overflow-hidden rounded-[1.5rem] border border-[#d8b08d] bg-[#f7ebdc] p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <img src="/2.jpg" alt="Menu showcase 2" className="h-40 w-full rounded-[1.2rem] object-cover" />
        </div>
        <div className="group flex-1 overflow-hidden rounded-[1.5rem] border border-[#d8b08d] bg-[#f7ebdc] p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <img src="/3.jpg" alt="Menu showcase 3" className="h-40 w-full rounded-[1.2rem] object-cover" />
        </div>
        <div className="group flex-1 overflow-hidden rounded-[1.5rem] border border-[#d8b08d] bg-[#f7ebdc] p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <img src="/4.jpg" alt="Menu showcase 4" className="h-40 w-full rounded-[1.2rem] object-cover" />
        </div>
      </div>
    </section>
  );
}
