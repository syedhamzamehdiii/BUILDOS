import React from 'react';
import Navbar from '../shared/Navbar';
import Navbody from '../components/Navbody';
import LandingC1 from '../components/LandingC1';
import LandingC2 from '../components/LandingC2';
import LandingC3 from '../components/LandingC3';
import LandingC4 from '../components/LandingC4';
import LandingC5 from '../components/LandingC5';
import LandingC6 from '../components/Landing6';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <Navbody />
      <LandingC1 />
      <LandingC2 />
      <LandingC3 />
      <LandingC4 />
      <LandingC5 />
      <LandingC6 />
      <Footer />
    </div>
  );
};

export default LandingPage;
