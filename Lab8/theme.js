document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('bookingForm');
  const successAlert = document.getElementById('formSuccessAlert');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (bookingForm.checkValidity()) {
        successAlert.classList.remove('d-none');
        bookingForm.reset();
        bookingForm.classList.remove('was-validated');
      } else {
        successAlert.classList.add('d-none');
        bookingForm.classList.add('was-validated');
      }
    });
  }

  // Dynamic Footer Year
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Autoclose mobile navbar menu
  const navLinks = document.querySelectorAll('.navbar-collapse .nav-link');
  const navbarCollapse = document.getElementById('mainNavbar');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // Highlight active nav link
  const sections = document.querySelectorAll('header[id], section[id]');
  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Preselect room in dropdown when clicking book on a room card
  const roomButtons = document.querySelectorAll('.room-book-btn');
  const roomSelect = document.getElementById('roomType');
  roomButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedRoom = btn.getAttribute('data-room');
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });
});