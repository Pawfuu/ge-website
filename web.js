// G&E Cleaning Services - Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll-Activated Floating Navbar
  const header = document.getElementById('main-header');
  const scrollThreshold = 40;

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      header?.classList.add('header-scrolled');
    } else {
      header?.classList.remove('header-scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 3. Pricing Toggle Handler (Pricing Page)
  const residentialBtn = document.getElementById('btn-residential');
  const commercialBtn = document.getElementById('btn-commercial');
  const residentialContent = document.getElementById('pricing-residential');
  const commercialContent = document.getElementById('pricing-commercial');

  if (residentialBtn && commercialBtn) {
    residentialBtn.addEventListener('click', () => {
      residentialBtn.className = "px-6 py-2.5 rounded-full text-xs font-bold bg-teal-600 text-white shadow-md transition";
      commercialBtn.className = "px-6 py-2.5 rounded-full text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 transition";
      residentialContent?.classList.remove('hidden');
      commercialContent?.classList.add('hidden');
    });

    commercialBtn.addEventListener('click', () => {
      commercialBtn.className = "px-6 py-2.5 rounded-full text-xs font-bold bg-teal-600 text-white shadow-md transition";
      residentialBtn.className = "px-6 py-2.5 rounded-full text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 transition";
      commercialContent?.classList.remove('hidden');
      residentialContent?.classList.add('hidden');
    });
  }

  // 4. Accordion Toggle Handler
  const accordionButtons = document.querySelectorAll('.accordion-btn');
  accordionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.accordion-icon');
      
      if (content) {
        const isOpen = content.classList.contains('open');
        // Close all accordions in same parent if needed
        document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('open'));
        document.querySelectorAll('.accordion-icon').forEach(i => i?.classList.remove('rotate-180'));

        if (!isOpen) {
          content.classList.add('open');
          icon?.classList.add('rotate-180');
        }
      }
    });
  });
});
