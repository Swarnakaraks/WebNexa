import React from 'react'
import Hero from '../components/Hero'
import Company from '../components/Company'
import Services from '../components/Services'
import Work from '../components/Work'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Company/>
      <Services/>
      <Work/>
    </div>
  )
}

export default Home