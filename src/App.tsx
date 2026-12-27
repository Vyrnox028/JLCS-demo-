/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {CranesSection} from './components/CranesSection';
import {EnquirySection} from './components/EnquirySection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ServiceAreaSection} from './components/ServiceAreaSection';
import {ServicesSection} from './components/ServicesSection';
import {StickyActions} from './components/StickyActions';

export default function App() {
  const [preselectedRequirement, setPreselectedRequirement] = useState('');

  const handleJumpToEnquiry = (requirement: string) => {
    setPreselectedRequirement(requirement);
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({behavior: 'smooth'});
      const nameInput = document.getElementById('enquiry-name');
      if (nameInput instanceof HTMLInputElement) {
        window.setTimeout(() => nameInput.focus({preventScroll: true}), 350);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#18181B]">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection onSelectEnquiryTopic={handleJumpToEnquiry} />
        <CranesSection onSelectCraneSlot={handleJumpToEnquiry} />
        <ServiceAreaSection />
        <GallerySection />
        <EnquirySection preselectedRequirement={preselectedRequirement} />
      </main>
      <Footer />
      <StickyActions />
    </div>
  );
}
