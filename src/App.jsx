import React, { useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Stat from "./Components/Stat/Stat";
import Products from "./Components/Products/Products";
import Step from "./Steps/Step";
import Pricing from "./Components/Pricing/Pricing";
import Workflow from "./Components/Workflow/Workflow";
import Footer from "./Components/Footer/Footer";
import Testimonials from "./Components/Testimonials/Testimonials";
import Faq from "./Components/Faq/Faq";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Navigation Path
const navItems = [
  { id: 1, name: "Products", path: "#products" },
  { id: 2, name: "Features", path: "#steps" },
  { id: 3, name: "Pricing", path: "#pricing" },
  { id: 4, name: "Testimonials", path: "#testimonials" },
  { id: 5, name: "FAQ", path: "#faq" },
];

const App = () => {
  const [carts, setCarts] = useState([]);

  const cartValue = carts.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="main">
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />

      <Navbar cartValue={cartValue} navItems={navItems} />
      <Hero />
      <Stat />
      <Products carts={carts} setCarts={setCarts} />
      <Step />
      <Pricing />
      <Testimonials />
      <Faq />
      <Workflow />
      <Footer navItems={navItems} />
    </div>
  );
};

export default App;
