import React from 'react'
import Navbar from "../Sections/Navbar"
import Home from "../Sections/Home"
import Categories from "../Sections/Categories"
import ProductPage from "../Sections/ProductsPage"
import Footer from '../Sections/Footer'

const MainPage = () => {
  return (
   <>
   <Navbar />
   <Home />
   <Categories />
   <ProductPage />
   <Footer />
   </>
  )
}

export default MainPage;