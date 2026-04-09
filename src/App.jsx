import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Header from './components/Header'
import Hero from './components/Hero'
import Pics from './components/Pics'
import Review from './components/Review'
import Footer from './components/Footer'


const App = () => {
  return (
    <>
      <Header></Header>
      <Hero></Hero>
      <Pics></Pics>
      <Review></Review>
      <Footer/>
    </>
  )
}

export default App
