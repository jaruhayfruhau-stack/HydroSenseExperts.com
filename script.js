/* Scottsdale Plumbing Clone - JS */

// Sticky header shadow on scroll
(function () {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
})();

// Set current year
(function () {
  const y = document.getElementById('copyYear');
  if (y) y.textContent = new Date().getFullYear();
})();

// Active nav link tracking
(function () {
  const links = document.querySelectorAll('.nav-item-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      // Collapse mobile menu after click
      const collapse = document.getElementById('mainNav');
      if (collapse && collapse.classList.contains('show')) {
        // eslint-disable-next-line no-undef
        const bs = bootstrap.Collapse.getInstance(collapse) || new bootstrap.Collapse(collapse, { toggle: false });
        bs.hide();
      }
    });
  });
})();

// Render services grid
(function () {
  const services = [
    { title: 'General Repair', image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=80&auto=format&fit=crop' },
    { title: 'Toilet & Faucet Repair', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&q=80&auto=format&fit=crop' },
    { title: 'Drain Cleaning', image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&q=80&auto=format&fit=crop' },
    { title: 'Water Heater Repair', image: 'img/water-heater-repair.jpg' },
    // { title: 'Equipment Connections', image: 'https://images.unsplash.com/photo-1585128792020-803d29415281?w=600&q=80&auto=format&fit=crop' },
    { title: 'Bathroom & Kitchen', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80&auto=format&fit=crop' },
    // { title: 'Home Additions', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80&auto=format&fit=crop' },
    // { title: 'Commercial Services', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80&auto=format&fit=crop' },
    { title: 'Repipes', image: 'img/pipe.jpg' },
    { title: 'Reverse Osmosis Systems', image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&q=80&auto=format&fit=crop' },
    { title: 'Residential Services', image: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?w=1920&q=80&auto=format&fit=crop' }
  ];

  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  grid.innerHTML = services.map(s => `
    <div class="col-6 col-md-4 col-lg-3">
      <a class="service-card" href="#contact">
        <div class="service-img-wrap">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
        </div>
        <div class="service-title">${s.title}</div>
      </a>
    </div>
  `).join('');
})();
