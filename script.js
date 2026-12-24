const track = document.getElementById('trendingTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function updateButtons() {
  // Show/hide left arrow
  if (track.scrollLeft <= 10) {
    prevBtn.classList.add('hidden');
  } else {
    prevBtn.classList.remove('hidden');
  }

  // Show/hide right arrow
  const maxScroll = track.scrollWidth - track.clientWidth - 10;
  if (track.scrollLeft >= maxScroll) {
    nextBtn.classList.add('hidden');
  } else {
    nextBtn.classList.remove('hidden');
  }
}

nextBtn.addEventListener('click', () => {
  track.scrollBy({ left: track.clientWidth * 0.85, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
  track.scrollBy({ left: -track.clientWidth * 0.85, behavior: 'smooth' });
});

track.addEventListener('scroll', updateButtons);
window.addEventListener('resize', updateButtons);


const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');

  button.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');

    // Close all other open FAQ items
    faqItems.forEach((otherItem) => {
      otherItem.classList.remove('active');
      otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Toggle the clicked item
    if (!isOpen) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});
