import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './Layout/layout'
import ProductById from './pages/ProductById'
import About from './pages/about'
import Home from './pages/home'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="product/:productId" element={<ProductById />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App