import React from 'react'
import "./App.css"
import Navbar from './components/navbar'
import Hero from './components/hero'
import Products from './components/Products'
import ActivitySection from './components/section'
import SupplySection from './components/section1'
import Jobs from './components/section3'
import News from './components/news'
import ContactSection from './components/foter'
import Footer from './components/footerr'

const App = () => {
  return (
    <div>
      <Hero/>
      <Products/>
      <ActivitySection/>
      <ActivitySection/>
      <SupplySection/>
      <Jobs/>
      <News/>
      <ContactSection/>
      <Footer/>
    </div>
  )
}

export default App
