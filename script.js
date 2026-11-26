// Mobile Nav Toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('active'));
  });
}

// WhatsApp Direct Concierge Form
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const division = document.getElementById('division').value;
    const message = document.getElementById('message').value.trim();

    const whatsappNumber = '919180262413';
    const text =
      `Hello *WELLVY PRIVATE LIMITED*,%0A%0A` +
      `*Name / Brand:* ${encodeURIComponent(name)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Category:* ${encodeURIComponent(division)}%0A` +
      `*Enquiry:* ${encodeURIComponent(message)}`;

    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  });
}