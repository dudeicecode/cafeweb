"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import MenuCard from "../components/MenuCard";

const menuItems = [
  { id: 1, name: "Espresso", price: 55, tag: "Hot", desc: "เข้มข้น กลิ่นหอม" },
  { id: 2, name: "Latte", price: 65, tag: "Hot", desc: "นุ่มละมุน นมสด" },
  { id: 3, name: "Cappuccino", price: 65, tag: "Hot", desc: "ฟองนมหนานุ่ม" },
  { id: 4, name: "Iced Americano", price: 60, tag: "Cold", desc: "สดชื่น ไม่ใส่นม" },
  { id: 5, name: "Matcha Latte", price: 75, tag: "Cold", desc: "ชาเขียวญี่ปุ่นแท้" },
  { id: 6, name: "Cocoa", price: 60, tag: "Cold", desc: "หวานมัน เด็กชอบ" },
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredMenu = selectedCategory === "All"
    ? menuItems
    : menuItems.filter(item => item.tag === selectedCategory);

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
          
          {/* Page Header */}
          <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:items-center border-b border-stone-300/60 pb-12">
            <div className="overflow-hidden rounded-[2rem] border border-[#e7cfb0] bg-[#fdf6eb] p-3 shadow-md">
              <img 
                src="/cat.gif" 
                alt="Cat GIF" 
                className="h-48 w-full rounded-[1.6rem] object-cover" 
              />
            </div>
            
            <div className="max-w-3xl">
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#7c4a2d]">
                Our Selection
              </span>
              <h1 className="mt-3 text-4xl font-extrabold text-stone-900 sm:text-5xl">
                เมนูของเรา
              </h1>
              <p className="mt-4 text-lg text-stone-700 leading-relaxed">
                คัดสรรเมล็ดกาแฟคุณภาพเยี่ยมและวัตถุดิบพรีเมียม เพื่อส่งมอบเครื่องดื่มแก้วโปรดที่เข้ากับอารมณ์และช่วงเวลาของคุณในทุก ๆ วัน
              </p>
            </div>
          </div>

          {/* Interactive Categories Filter */}
          <div className="mt-12 flex flex-wrap gap-3 justify-center md:justify-start">
            {["All", "Hot", "Cold"].map((category) => {
              const isActive = selectedCategory === category;
              const label = category === "All" ? "ทั้งหมด" : category === "Hot" ? "เครื่องดื่มร้อน" : "เครื่องดื่มเย็น";
              
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 shadow-sm border ${
                    isActive
                      ? "bg-[#7c4a2d] text-white border-[#7c4a2d] shadow-md"
                      : "bg-white/80 text-stone-800 border-[#d8b08d] hover:bg-[#7c4a2d] hover:text-white"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Menu Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} {...item} />
            ))}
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
