import MenuCard from "./MenuCard";

const menu = [
  { id: 1, name: "Espresso", price: 55, tag: "Hot", desc: "เข้มข้น กลิ่นหอม" },
  { id: 2, name: "Latte", price: 65, tag: "Hot", desc: "นุ่มละมุน นมสด" },
  { id: 3, name: "Cappuccino", price: 65, tag: "Hot", desc: "ฟองนมหนานุ่ม" },
  { id: 4, name: "Iced Americano", price: 60, tag: "Cold", desc: "สดชื่น ไม่ใส่นม" },
  { id: 5, name: "Matcha Latte", price: 75, tag: "Cold", desc: "ชาเขียวญี่ปุ่นแท้" },
  { id: 6, name: "Cocoa", price: 60, tag: "Cold", desc: "หวานมัน เด็กชอบ" },
];

export default function Menu() {
  return (
    <section id="menu" className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:items-start">
          <div className="overflow-hidden rounded-[1.5rem] border border-[#e7cfb0] bg-[#fdf6eb] p-3 shadow-sm">
            <img src="/cat.gif" alt="Cat GIF" className="h-44 w-full rounded-[1.2rem] object-cover" />
          </div>

          <div className="max-w-2xl pt-2">
            <p className="text-lg font-extrabold uppercase tracking-[0.35em] text-[#7c4a2d] sm:text-xl">เมนูของเรา</p>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              เลือกเครื่องดื่มให้เข้ากับอารมณ์ของคุณ
            </h2>
            <p className="mt-3 text-lg text-stone-600">
              เลือกกาแฟที่คุณชื่นชอบและจับคู่กับขนมจากเคาน์เตอร์ได้เลย
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {menu.map((item) => (
            <MenuCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
