import React from 'react';
import logo from './assets/Logo.png';
import image from './assets/big.png';

const App = () => {
  return (
    <div>
      <div className="header w-340 border-2 border-black rounded-lg m-5 p-5">
        <ul className='flex justify-around items-center'>
          <img src={logo} alt="logo" className='logo w-25' />
          <li>Home</li>
          <li>Features</li>
          <li>Community</li>
          <li>Blog</li>
          <li>Pricing</li>
          <button type="button" className='button w-45 h-15 bg-green-600 rounded-lg text-white'>Register Now</button>
        </ul>
      </div>
      <section className='section w-340 border-2 border-black rounded-lg m-5 p-5 grid grid-cols-2 h-192  '>
        <div className='divsection1 w-335 h-90 rounded-lg p-5 grid grid-cols-2 gap-5'>
          <div className='div1 w-160 h-80 border-2 border-black rounded-lg p-5'>
            <h1 className='div1h1 text-black text-6xl'>Lessons and insights 
            <a className='a text-green-500'> from 8 years</a></h1>
            <p className="pdiv1 text-3xl">Where to grow your business as a photographer: site or social media?</p>
            <button className="buttondiv1 w-55 bg-green-500 h-17 text-white rounded-lg mt-[20px]">Register</button>
          </div>
          <div className="imgdiv1 w-160 h-80 border-2 border-black rounded-lg p-5">
            <img src={image} alt="big" className='big w-80'/>
          </div>
        </div>
        <div className='divsection2 w-335 h-60  border-2 border-black mt-90 gap-5  items-center'>

        </div>
        <div></div>
        <div></div>
      </section>
    </div>
  );
};

export default App;
