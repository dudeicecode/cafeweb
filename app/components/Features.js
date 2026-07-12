const features = [
  {
    title: "เมล็ดกาแฟคั่วอย่างพิถีพิถัน",
    text: "กาแฟคั่วสดใหม่ให้กลิ่นหอมลึกและรสชาติอันเข้มข้นในทุกคำหนึ่ง",
  },
  {
    title: "พื้นที่นั่งชิลแบบอบอุ่น",
    text: "บรรยากาศเงียบสงบ เหมาะสำหรับทำงาน อ่านหนังสือ หรือคุยกันยาว ๆ",
  },
  {
    title: "ใส่ใจในทุกชิ้น",
    text: "ขนมและเครื่องดื่มทุกอย่างถูกปรุงด้วยความเอาใจใส่เพื่อความอุ่นใจ",
  },
];

export default function Features() {
  return (
    <section id="about" className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-stone-200 bg-[#f0e1cf] p-8 lg:p-12">
        <div className="max-w-2xl">
          <p className="text-base font-bold uppercase tracking-[0.35em] text-[#7c4a2d] sm:text-lg">ทำไมคนถึงชอบ</p>
          <h2 className="mt-1 text-3xl font-bold text-stone-900 sm:text-4xl">
            รายละเอียดเล็ก ๆ แต่ให้ความอบอุ่นมากมาย
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-[1.5rem] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-stone-900">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
