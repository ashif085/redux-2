import React from 'react'

function Navbar() {
  return (
    <nav className="flex items-center justify-between gap-10 bg-slate-900 px-6 py-4 text-white shadow-md">
      <div className="text-xl font-bold">Redux App</div>

      <ul className="flex items-center gap-10 list-none m-0 p-0">
        <li><a className="text-white hover:text-blue-300 transition" href="#">Home</a></li>
        <li><a className="text-white hover:text-blue-300 transition" href="#">About</a></li>
        <li><a className="text-white hover:text-blue-300 transition" href="#">Services</a></li>
        <li><a className="text-white hover:text-blue-300 transition" href="#">Contact</a></li>
      </ul>

      <a className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500 transition" href="#">Login</a>
    </nav>
  )
}

export default Navbar
