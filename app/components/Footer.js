export default function Footer() {
  return (
    <footer id="contact" className="border-t border-stone-200 bg-[#ead9c2] px-6 py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] bg-white p-8 shadow-sm md:grid-cols-2 lg:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#7c4a2d]">มาหาเรา</p>
          <h2 className="mt-3 text-2xl font-bold text-stone-900">BlackNCafe</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-stone-600">
            42 Coffee Lane, Sukhumvit 45<br />
            Bangkok, Thailand
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#7c4a2d]">เวลาเปิดให้บริการ</p>
          <ul className="mt-4 space-y-2 text-sm text-stone-600">
            <li>จันทร์–ศุกร์: 07:00 – 20:00</li>
            <li>เสาร์–อาทิตย์: 08:00 – 21:00</li>
            <li>โทร: 02-555-0142</li>
            <li>อีเมล: hello@blackncafe.com</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
