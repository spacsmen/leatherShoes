import React from 'react';
import Navbar from '../../components/Navbaar';
import HeroSection from '../../components/HeroSection';
import Categories from '../../components/Categories';
import Footer from '../../components/Footer';
import TrendingProducts from '../../components/Trendingproducts';
import Faqs from '../../components/Faqs';




export default function Index() {
  return (
 
      <div className=''>
     <Navbar border="true"/> 
     <HeroSection/>
     <Categories/>
     <TrendingProducts/>
    <Faqs/>
     <Footer/>
      </div>
      
  );
}