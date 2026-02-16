import React from 'react'
import { Outlet } from 'react-router'
import Header from '../Shared/Header'
import Footer from '../Shared/Footer'

import MobileHeader from '../Shared/MobileHeader'
import MoblieBottomNav from '../Shared/MoblieBottomNav'
import ScrollToTop from '../scrollTop'


const MainLayout = () => {
  return (
    <div>
      {/* <ScrollToTop /> */}
      <div className="hidden lg:block">
        <Header />
      </div>
      <MobileHeader />
      {/* <ScrollToTop /> */}
      <main className="pt-16 lg:pt-26 min-h-screen bg-white">
        <Outlet />
      </main>
      <Footer />
      <MoblieBottomNav />
    </div>
  );
}

export default MainLayout
