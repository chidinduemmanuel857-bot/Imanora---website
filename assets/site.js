document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu');
  const nav = document.querySelector('nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    }));
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent(`[Imanora website] ${data.get('topic') || 'General enquiry'}`);
      const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nTopic: ${data.get('topic')}\n\n${data.get('message')}`);
      const status = document.getElementById('status');
      if (status) status.textContent = 'Opening your email application. If it does not open, email info@imanora.com directly once the mailbox is active.';
      window.location.href = `mailto:info@imanora.com?subject=${subject}&body=${body}`;
    });
  }
});
