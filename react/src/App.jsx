import React from 'react'
import './App.css'
import User from './companent/user'
import Header from './companent/header'
import Menu from './companent/menu'
import Calories from './companent/calories '
import Duration from './companent/duration'
import Food from './companent/food'
import Service from './companent/service'
import Delivery from './companent/delivery'
import Faq from './companent/faq'
import Consultation from './companent/namephone'
import Reviews from './companent/reviews '
import Trial from './companent/trial'
import Subscribe from './companent/subscribs'
import Footer from './companent/foter'

const App = () => {
  return (
    <div>

  <Header/>
  <User/>
  <Menu/>
<Calories/>
<Duration/>
<Food/>
<Service/>
<Delivery/>
<Faq/>
<Consultation/>
<Reviews/>
<Trial/>
<Subscribe/>
<Footer/>
      
    </div>
  )
}

export default App
