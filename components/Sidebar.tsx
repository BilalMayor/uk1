"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menus = [
    { name: "Home", href: "/" },
    { name: "Competencies", href: "/competencies" },
    { name: "Profession", href: "/profession" },
  ];

  return (
    <>
      {/* Tombol Hamburger (sama persis seperti di PDF) */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-6 left-6 z-50 p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-all md:hidden"
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:shadow-none md:border-r md:border-gray-200`}
      >
        {/* Header Sidebar */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800">SMK Telkom Malang</h2>
              <p className="text-sm text-gray-500">Software Engineering</p>
            </div>
            {/* Tombol X di mobile */}
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Menu */}
        <nav className="mt-6">
          {menus.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-4 px-8 py-4 text-gray-700 hover:bg-gray-100 transition ${
                pathname === item.href ? "bg-blue-50 text-blue-700 border-r-4 border-blue-600 font-semibold" : ""
              }`}
            >
              <div className="w-8 text-center">
                {item.name === "Home" && "🏠"}
                {item.name === "Competencies" && "📊"}
                {item.name === "Profession" && "💼"}
              </div>
              <span className="text-lg">{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Overlay gelap saat buka di HP */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}