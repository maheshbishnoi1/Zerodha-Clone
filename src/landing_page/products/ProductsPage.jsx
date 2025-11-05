import React from 'react'
import Navbar from '../Navbar';
import Footer from '../Footer';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Hero from './Hero';
import Universe from './Universe';

function ProductsPage() {
    return ( 
        <> 
            <Hero />
            <LeftSection />
            <RightSection />
            <Universe />
        </>
     );
}

export default ProductsPage;