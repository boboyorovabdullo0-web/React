import React from 'react'
import "./App.css"
import Navbar from './companents/navbar'
import Hero from './companents/hero'
import Section1 from './companents/section'
import Section2 from './companents/masiv'
import Section3 from './companents/section1'
import SectionMarkets from './companents/section2'
import ProgramSection from './companents/section3'
import ResultsSection from './companents/section4'
import Section4 from './companents/section5'
import Section5 from './companents/section6'
import Section6 from './companents/section7'
import SectionExperts from './companents/section10'
import Section9 from './companents/section11'
import Section7 from './companents/section12'
import Section10 from './companents/section13'
import Section8 from './companents/section14'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Section1/>
      <Section2/>
      <Section3/>
      <SectionMarkets/>
      <ProgramSection/>
      <Section4/>
      <ResultsSection/>
      <Section5/>
      <Section6/>
      <SectionExperts/>
      <Section7/>
      <Section10/>
      <Section8/>
    </div>
  )
}

export default App