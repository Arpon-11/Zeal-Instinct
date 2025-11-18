import React from 'react'
import Navbar from './sections/navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Posts from './sections/Posts';
import Origin from './sections/Origin';
import Contact from './sections/Contact';


const App = () => {
  return <div className='container mx-auto max-w-7xl'>
    < Navbar />
    < Hero /> 
    < About /> 
    < Origin />
    < Posts />
    < Contact />
    {/* footer */}
  </div>
};

export default App
  