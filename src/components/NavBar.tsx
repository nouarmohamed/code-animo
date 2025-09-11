'use client'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white/70 backdrop-blur-md fixed z-50 w-full flex justify-between items-center h-16">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img
          src="/logo.png" // Place your logo.svg file inside the public folder
          alt="CodeAnimo Logo"
          className="w-18"
        />
        <h2 className="text-2xl font-bold font-Poppins text-dark-800 max-sm:hidden">
          CodeAnimo
        </h2>
      </div>

      {/* Links for larger screens */}
      <div className="hidden md:flex gap-6">
        <a href="#" className="text-gray-800 hover:text-purple-600 transition">
          Home
        </a>
        <a href="#" className="text-gray-800 hover:text-purple-600 transition">
          Tutorials
        </a>
        <a href="#" className="text-gray-800 hover:text-purple-600 transition">
          About
        </a>
        <a
          href="/editor"
          className="text-gray-800 hover:text-purple-600 transition"
        >
          Editor
        </a>
      </div>

      {/* Mobile menu button */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-800 focus:outline-none text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <a
            href="#"
            className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
          >
            Home
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
          >
            Tutorials
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
          >
            About
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  )
}
