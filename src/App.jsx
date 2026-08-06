import React from 'react'
import Navbar from './components/Navbar'
import UserDetails from './components/UserDetails'

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <UserDetails />


      <main className="p-10 text-center">
        <h1 className="text-4xl font-bold text-slate-800">Welcome to React Navbar</h1>
        {/* <p className="mt-3 text-slate-600">This is a simple navbar built with React and Tailwind CSS.</p> */}
      </main>
    </div>
  )
}

export default App
