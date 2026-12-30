import AboutCTA from '@/components/About/AboutCTA'
import AboutMaterialsSection from '@/components/Home/AboutMaterialsSection'
import AboutUs2 from '@/components/Home/AboutUs2'
import CenterOutProducts from '@/components/Home/CenterOutProducts'
import CenterOutProducts2 from '@/components/Home/CenterOutProducts2'
import CompanyStats from '@/components/Home/CompanyStats'
import DirectorsSection from '@/components/Home/DirectorsSection'
import ExhibitionsSquareCollage from '@/components/Home/ExhibitionsSquareCollage'
import FAQSection from '@/components/Home/FAQSection'
import Hero from '@/components/Home/Hero'
import IndustriesSection from '@/components/Home/IndustriesSection'
import IndustriesSection2 from '@/components/Home/IndustriesSection2'
import OurProcess from '@/components/Home/OurProcess'
import ProductCategories from '@/components/Home/ProductCategories'
import Testimonials from '@/components/Home/Testimonials'
import TitaniumComparisonWithImages from '@/components/Home/TitaniumComparisonWithImages'
import WhyChooseUs from '@/components/Home/WhyChooseUs'
import React from 'react'

export default function page() {
  return (
    <>

    <Hero/>
    <ProductCategories/>
    <CompanyStats/>
    <AboutUs2/>
    {/* <AboutMaterialsSection/> */}
    <DirectorsSection/>
    <WhyChooseUs/>
    <CenterOutProducts2/>
    {/* <CenterOutProducts/> */}
   
    <TitaniumComparisonWithImages/>
    <IndustriesSection2/>
    {/* <IndustriesSection/> */}
    <ExhibitionsSquareCollage/>
     <AboutCTA/>
    <Testimonials/>
     <OurProcess/>
    <FAQSection/>
    </>
  )
}
