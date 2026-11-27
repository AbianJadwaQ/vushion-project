
const vushionToggle = document.getElementById('vushion_toggle');
const vushionMenu = document.getElementById('vushion_menu');

vushionToggle.addEventListener('click', () => {
  const isOpen = vushionMenu.classList.toggle('open');

  vushionToggle.setAttribute('aria-expanded', String(isOpen));
  vushionToggle.textContent = isOpen ? '×' : '☰';
});


document.querySelectorAll('.vushion_menu a').forEach(link => link.addEventListener('click', () => {
  vushionMenu.classList.remove('open');
  vushionToggle.setAttribute('aria-expanded', 'false');
  vushionToggle.textContent = '☰';
}));


document.querySelectorAll('.vushion_filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.vushion_filter').forEach(item => item.classList.remove('active'));

  button.classList.add('active');

  const filter = button.dataset.filter;

  document.querySelectorAll('.vushion_gallery_item').forEach(item => {
    item.style.display = filter === 'all' || item.dataset.category === filter ? '' : 'none';
  });
}));


const vushionLightbox = document.getElementById('vushion_lightbox');
const vushionLightboxImg = document.getElementById('vushion_lightbox_img');

document.querySelectorAll('.vushion_gallery_item').forEach(item => item.addEventListener('click', () => {
  vushionLightboxImg.src = item.querySelector('img').src;
  vushionLightboxImg.alt = item.querySelector('img').alt;

  document.getElementById('vushion_lightbox_caption').textContent = item.dataset.title;

  vushionLightbox.classList.add('open');
  vushionLightbox.setAttribute('aria-hidden', 'false');
}));


function closeVushionLightbox() {
  vushionLightbox.classList.remove('open');
  vushionLightbox.setAttribute('aria-hidden', 'true');
  vushionLightboxImg.src = '';
}

document.getElementById('vushion_lightbox_close').addEventListener('click', closeVushionLightbox);

vushionLightbox.addEventListener('click', e => {
  if (e.target === vushionLightbox) closeVushionLightbox();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeVushionLightbox();
});


document.getElementById('vushion_contact_form').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('vushion_name').value.trim();
  const email = document.getElementById('vushion_email').value.trim();
  const service = document.getElementById('vushion_service').value;
  const message = document.getElementById('vushion_message').value.trim();

  const text = `Halo Vushion Project! Saya ingin bertanya/memesan jasa fotografi.\n\nNama: ${name}\nEmail: ${email}\nJenis layanan: ${service}\nDetail: ${message}\n\nTerima kasih.`;

  window.open(`https://wa.me/6285797581957?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});


document.getElementById('vushion_year').textContent = new Date().getFullYear();
