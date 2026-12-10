"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { useLenisScroll } from "@/hooks/useLenisScroll.js";
import Navbar from "@/components/navigation/Navbar.jsx";
import Footer from "@/components/layout/Footer.jsx";
import SearchOverlay from "@/components/search/SearchOverlay.jsx";
import TrailerModal from "@/components/modals/TrailerModal.jsx";
import PhoneSignInModal from "@/components/auth/PhoneSignInModal.jsx";
import ToastContainer from "@/components/ui/ToastContainer.jsx";
import BackToTop from "@/components/ui/BackToTop.jsx";

export default function AppChrome({ children }) {
  const pathname = usePathname();
  useLenisScroll();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#080808] text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <SearchOverlay />
        <TrailerModal />
        <PhoneSignInModal />
        <ToastContainer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
