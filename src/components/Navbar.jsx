import React from 'react'

const Navbar = () => {
  return (
      <nav className="bg-slate-600 shadow-sm py-4 sticky top-0 z-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-zinc-100 text-shadow-md">
              Gergely Terpecz
            </h1>
            <div className="space-x-6">
              <a
                href="#about"
                className="text-slate-100 hover:text-slate-300 hover:underline text-2xl"
              >
                About
              </a>
              <a
                href="#skills"
                className="text-slate-100 hover:text-slate-300 hover:underline text-2xl"
              >
                Skills
              </a>
                            <a
                href="#projects"
                className="text-slate-100 hover:text-slate-300 hover:underline text-2xl"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-slate-100 hover:text-slate-300 hover:underline text-2xl"
              >
                Contact
              </a>

            </div>
          </div>
        </div>
      </nav>
  )
}

export default Navbar