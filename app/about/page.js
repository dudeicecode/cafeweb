import Link from "next/link";
import Navbar from "../components/Navbar";

const features = [
  {
    id: "01",
    title: "Slow-roasted beans",
    text: "เมล็ดกาแฟที่ผ่านการคั่วอย่างพิถีพิถันและเชี่ยวชาญ ดึงเอากลิ่นหอมและรสชาติที่ลุ่มลึกออกมาในทุกแก้วที่คุณดื่ม",
  },
  {
    id: "02",
    title: "Warm, welcoming space",
    text: "บรรยากาศที่เงียบสงบและเป็นกันเอง ออกแบบมาเพื่อให้คุณนั่งทำงาน อ่านหนังสือ หรือพบปะพูดคุยได้อย่างผ่อนคลาย",
  },
  {
    id: "03",
    title: "Made with care",
    text: "ทุกแก้วเครื่องดื่มและขนมหวานถูกรังสรรค์ขึ้นอย่างใส่ใจในรายละเอียดประดุจงานศิลปะ เพื่อความสุขของคุณในทุกคำ",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#ead9c2] text-stone-800 flex flex-col">
      <Navbar />

      <main className="flex-grow px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">

          {/* Back Button */}
          <div className="mb-8">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 rounded-full border border-[#d8b08d] bg-white/70 px-4 py-2 text-sm font-semibold text-stone-800 transition duration-300 hover:-translate-y-0.5 hover:bg-[#7c4a2d] hover:text-white hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
              ย้อนกลับหน้าแรก
            </Link>
          </div>
          
          {/* Main Hero & Story */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            
            {/* Left Story Column */}
            <div className="space-y-6">
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#7c4a2d]">
                Our Story
              </span>
              <h1 className="text-4xl font-extrabold text-stone-900 sm:text-5xl">
                เริ่มต้นจากความรักในกลิ่นอายของกาแฟ
              </h1>
              <p className="text-lg text-stone-700 leading-relaxed">
                BlackNCafe ก่อตั้งขึ้นจากความหลงใหลในความกลมกล่อมของกาแฟคั่วสดและความตั้งใจที่จะสร้างพื้นที่ที่ให้ความรู้สึกเหมือนบ้านหลังที่สองของทุกคน
              </p>
              <p className="text-stone-600 leading-relaxed">
                เราคัดสรรเมล็ดกาแฟจากแหล่งปลูกที่ยั่งยืน ผ่านการคั่วโดยบาริสต้าผู้เชี่ยวชาญเพื่อให้ได้รสชาติและเอกลักษณ์เฉพาะตัว รวมถึงการจัดแต่งร้านด้วยเฟอร์นิเจอร์ไม้โทนอุ่นและต้นไม้สีเขียว เพื่อความสบายตาและความสุขในทุกเวลาที่คุณมาเยือน
              </p>
            </div>

            {/* Right Graphic/Vibe Column */}
            <div className="relative rounded-[2rem] border border-[#e7cfb0] bg-[#fdf6eb] p-4 shadow-lg overflow-hidden h-[350px]">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage: "linear-gradient(rgba(124, 74, 45, 0.15), rgba(20, 14, 10, 0.3)), url('/ice.png')",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur p-6 rounded-2xl border border-stone-200/80 shadow-md">
                <h3 className="text-lg font-bold text-stone-900">Cozy Vibe & Quality Brews</h3>
                <p className="mt-2 text-sm text-stone-600">สัมผัสประสบการณ์กาแฟที่รังสรรค์ด้วยความใส่ใจได้ทุกวันที่ BlackNCafe</p>
              </div>
            </div>

          </div>

          {/* Features Section ("ทำไมคนถึงชอบ") */}
          <div className="mt-24">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#7c4a2d]">
                Why People Love Us
              </span>
              <h2 className="mt-3 text-3xl font-bold text-stone-900 sm:text-4xl">
                รายละเอียดเล็ก ๆ แต่ให้ความอบอุ่นมากมาย
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <div 
                  key={feature.title} 
                  className="group rounded-[2rem] border border-stone-200/80 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="text-3xl font-black text-[#7c4a2d]/25 group-hover:text-[#7c4a2d]/60 transition-colors duration-300 mb-6">
                    {feature.id}
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 group-hover:text-[#7c4a2d] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-stone-600">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-stone-300/40 py-8 text-center text-sm text-stone-600">
        <p>© 2026 BlackNCafe. All rights reserved.</p>
      </footer>
    </div>
  );
}
