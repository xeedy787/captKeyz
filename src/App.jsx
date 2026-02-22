import React from "react"
import Nav from "./sectionz/Nav"
import Health from "./sectionz/Health"
import Hero from "./sectionz/Hero"
import Vision from "./sectionz/Vision"
import Couple from "./sectionz/Couple"
import Product from "./sectionz/Product"
import Footer from "./sectionz/Footer"
import Framer from "./sectionz/Framer"



const App = () => {
  return (
  <div className="p-10">
    <Nav />
    <Health />
    <Hero />
    <Vision />
    <Couple />
    <Product />
    <Footer />
    <Framer />
    
    
  </div>
  )
}


export default App

// shadow-[0_2px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] pb-0.5