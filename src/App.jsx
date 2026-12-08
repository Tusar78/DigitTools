import React from 'react';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Stat from './Components/Stat/Stat';

// Navigation Path
const navItems = [
  {
    id: 1,
    name: "Products",
    path: "/products",
  },
  {
    id: 2,
    name: "Features",
    path: "/features",
  },
  {
    id: 3,
    name: "Pricing",
    path: "/pricing",
  },
  {
    id: 4,
    name: "Testimonials",
    path: "/testimonials",
  },
  {
    id: 5,
    name: "FAQ",
    path: "/faq",
  },
];

const App = () => {
  return (
    <div className='main'>
      <Navbar navItems={navItems} />
      <Hero />
      <Stat />
    </div>
  );
};

export default App;