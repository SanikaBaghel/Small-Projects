// Grab elements
const modalOverlay = document.querySelector('.modal-overlay');
const modalContent = modalOverlay.querySelector('.modal-content');
const closeBtn = modalOverlay.querySelector('.close-btn');
const openButtons = document.querySelectorAll('.open-modal');

// Open modal handler
openButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.dataset.modal;
    const content = btn.dataset.content;

    // Only one modal in this example
    if (modalOverlay.id === modalId) {
      if (content) {
        modalContent.innerHTML = content;
      } else {
        // Default content if no data-content attribute
        modalContent.innerHTML = `<p>This is a reusable modal component for your assignment!</p>`;
      }
      modalOverlay.classList.add('active');
    }
  });
});

// Close modal on 'X' click
closeBtn.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});

// Close modal on clicking outside the modal box (overlay)
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('active');
  }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
    modalOverlay.classList.remove('active');
  }
});
