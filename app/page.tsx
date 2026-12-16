import React from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Highlights from "../components/Highlights"

const page = () => {
  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <Highlights />
    </main>
  )
}

export default page
