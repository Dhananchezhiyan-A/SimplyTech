import { useState } from 'react';

import { Link } from 'react-router-dom';

import { FaBars } from 'react-icons/fa';

import logoWhite from '../../assets/logos/simplytech-logo-white.svg';

import Button from '../common/Button';

import Navbar from './Navbar';

import Sidebar from './Sidebar';



const Header = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);



  return (

    <header className="sticky top-0 z-50 border-b border-nav-border bg-nav">

      <div className="container-custom">

        <div className="flex h-[72px] items-center gap-6 lg:h-20">

          <Link to="/" className="flex shrink-0 items-center" aria-label="SimplyTech Home">

            <img

              src={logoWhite}

              alt="SimplyTech"

              className="h-11 w-auto md:h-14"

              loading="eager"

            />

          </Link>



          <div className="hidden flex-1 lg:flex lg:justify-center">

            <Navbar />

          </div>



          <div className="ml-auto flex items-center gap-4">

            <Button to="/contact" variant="nav" size="sm" className="hidden sm:inline-flex">

              Get Free Consultation

            </Button>

            <button

              type="button"

              className="p-2 text-white hover:text-white/80 lg:hidden"

              onClick={() => setSidebarOpen(true)}

              aria-label="Open menu"

            >

              <FaBars className="text-xl" />

            </button>

          </div>

        </div>

      </div>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

    </header>

  );

};



export default Header;