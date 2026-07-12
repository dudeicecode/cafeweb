"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Inquiry",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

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
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#7c4a2d]">
              Get in Touch
            </span>
            <h1 className="mt-3 text-4xl font-extrabold text-stone-900 sm:text-5xl">
              ติดต่อเรา
            </h1>
            <p className="mt-4 text-lg text-stone-700 leading-relaxed">
              หากคุณมีข้อสงสัย ต้องการสอบถามข้อมูลเพิ่มเติม หรือจองโต๊ะสำหรับกลุ่มคณะ สามารถกรอกรายละเอียดลงในฟอร์มหรือติดต่อผ่านทางโทรศัพท์ได้เลยครับ
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            
            {/* Left Column: Contact info */}
            <div className="space-y-6">
              
              {/* Address card */}
              <div className="rounded-[1.5rem] border border-stone-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fdf6eb] text-[#7c4a2d]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">ที่ตั้งของร้าน</h3>
                    <p className="mt-1 text-sm text-stone-600">42 Coffee Lane, Sukhumvit 45, Bangkok, Thailand</p>
                  </div>
                </div>
              </div>

              {/* Hours card */}
              <div className="rounded-[1.5rem] border border-stone-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fdf6eb] text-[#7c4a2d] shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">เวลาทำการ</h3>
                    <ul className="mt-2 space-y-1 text-sm text-stone-600">
                      <li className="flex justify-between gap-6">
                        <span className="font-medium">จันทร์ - ศุกร์:</span>
                        <span>07:00 – 20:00</span>
                      </li>
                      <li className="flex justify-between gap-6">
                        <span className="font-medium">เสาร์ - อาทิตย์:</span>
                        <span>08:00 – 21:00</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact info card */}
              <div className="rounded-[1.5rem] border border-stone-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fdf6eb] text-[#7c4a2d] shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-1.514 2.206a13.791 13.791 0 0 1-7.417-7.417l2.206-1.514c.362-.272.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">ช่องทางการติดต่อ</h3>
                    <ul className="mt-2 space-y-1 text-sm text-stone-600">
                      <li className="flex items-center gap-2">
                        <span className="font-medium">เบอร์โทร:</span>
                        <a href="tel:02-555-0142" className="hover:text-[#7c4a2d] transition-colors">02-555-0142</a>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="font-medium">อีเมล:</span>
                        <a href="mailto:hello@blackncafe.com" className="hover:text-[#7c4a2d] transition-colors">hello@blackncafe.com</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Reservation / Message form */}
            <div className="rounded-[2rem] border border-stone-200/80 bg-white p-8 shadow-md">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fdf6eb] text-[#7c4a2d]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900">ส่งข้อความเรียบร้อย!</h3>
                  <p className="text-sm text-stone-600 max-w-sm mx-auto">
                    ขอบคุณที่ติดต่อ BlackNCafe ทางเราได้รับข้อความของท่านแล้ว และจะติดต่อกลับผ่านอีเมล {formData.email} โดยเร็วที่สุดครับ
                  </p>
                  <button 
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", subject: "Inquiry", message: "" });
                    }} 
                    className="mt-6 rounded-full bg-[#7c4a2d] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5f351f]"
                  >
                    ส่งข้อความอื่น
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-bold text-stone-900">ส่งข้อความหาเรา / จองโต๊ะ</h2>
                  
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-stone-700">ชื่อของคุณ</label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="สมชาย ใจดี"
                      className="mt-2 block w-full rounded-xl border border-stone-300 bg-[#fdf6eb]/30 px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-[#7c4a2d] focus:outline-none focus:ring-2 focus:ring-[#7c4a2d]/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-stone-700">อีเมล</label>
                    <input 
                      type="email" 
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="somchai@example.com"
                      className="mt-2 block w-full rounded-xl border border-stone-300 bg-[#fdf6eb]/30 px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-[#7c4a2d] focus:outline-none focus:ring-2 focus:ring-[#7c4a2d]/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-stone-700">วัตถุประสงค์</label>
                    <select 
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="mt-2 block w-full rounded-xl border border-stone-300 bg-white/50 px-4 py-3 text-sm text-stone-900 focus:border-[#7c4a2d] focus:outline-none focus:ring-2 focus:ring-[#7c4a2d]/30"
                    >
                      <option value="Inquiry">สอบถามทั่วไป</option>
                      <option value="Reservation">จองโต๊ะ / จัดสถานที่</option>
                      <option value="Feedback">ข้อแนะนำติชม</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-stone-700">ข้อความ</label>
                    <textarea 
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="เขียนรายละเอียดข้อความที่ต้องการติดต่อที่นี่..."
                      className="mt-2 block w-full rounded-xl border border-stone-300 bg-[#fdf6eb]/30 px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-[#7c4a2d] focus:outline-none focus:ring-2 focus:ring-[#7c4a2d]/30 resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full rounded-full bg-[#7c4a2d] py-3 text-sm font-semibold text-white transition hover:bg-[#5f351f] hover:shadow-md cursor-pointer text-center"
                  >
                    ส่งข้อความ
                  </button>
                </form>
              )}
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
