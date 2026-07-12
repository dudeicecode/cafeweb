import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#ead9c2] text-stone-800 flex flex-col justify-between">
      <div>
        <Navbar />
        <main>
          <Hero />
        </main>
      </div>
      <footer className="border-t border-stone-300/40 py-8 text-center text-sm text-stone-600">
        <p>© 2026 BlackNCafe. All rights reserved.</p>
      </footer>
    </div>
  );
}
