import Slider from './Carousel.jsx';
import About from './About.jsx';
import Services from './Services.jsx';
import Para from './Whyus.jsx';
import FAQ from './FAQ.jsx';
import Contact from './Contact.jsx';
import Truck from './Truckfleet.jsx';
import './local.css'
import Gotop from './GoToTop.jsx';

const Home = () => {
  return (
    <>
      {/* Home Page Slider  */}
      <Gotop/>
      <section className="Slider">
        <Slider />
      </section>

      {/* ############################################################# */}

      {/* About Section */}
      <section className='About' id="about">
       <About/>
      </section>

      {/* ############################################################# */}

      {/* Services Section */}
      <section className='Services' id="services">
        <Services/>
      </section>

      {/* ############################################################# */}

      {/* Marque Slider (Infinite) */}
      <section className='Marque'>
        <section className="relative w-full bg-[#fffffe] border-y-2 border-orange-500 overflow-hidden h-[50px] flex items-center">
          <div className="flex w-max animate-marquee">
            {/* First Copy */}
            <span className="px-8 text-[#171717] font-semibold text-lg whitespace-nowrap">
              🚚 Fast Dispatch ✦ 📦 Reliable Cargo Delivery ✦ 🛣️ Nationwide Coverage ✦ 🏠 House & Office Moving ✦ 🚛 Fleet Management ✦ 📑 DOT Compliance ✦ ⏱️ On-Time Delivery ✦ 💼 Business Logistics ✦
            </span>
            {/* Second Copy for Seamless Loop */}
            <span className="px-8 text-[#171717] font-semibold text-lg whitespace-nowrap">
              🚚 Fast Dispatch ✦ 📦 Reliable Cargo Delivery ✦ 🛣️ Nationwide Coverage ✦ 🏠 House & Office Moving ✦ 🚛 Fleet Management ✦ 📑 DOT Compliance ✦ ⏱️ On-Time Delivery ✦ 💼 Business Logistics ✦
            </span>
          </div>
        </section>
      </section>

       {/* ############################################################# */}

      {/* Why us Section */}
      <section className='Para' id="whyus">
        <Para/>
      </section>
      {/* ############################################################# */}

      {/* Truckfleet */}
      <section className='fleet'>
        <Truck/>
      </section>


      {/* ############################################################# */}
      {/* FAQ Section */}
      <section className='FAQ'>
        <FAQ/>
      </section>

      {/* ############################################################# */}
      {/* Contact Section */}
      <section className='Contact' id="contact">
        <Contact/>
      </section>
    </>
  );
};

export default Home;
