const buttons = document.querySelectorAll('.axes button');
const passages = document.querySelectorAll('[data-axis]');
const explanation = document.querySelector('.hint');

for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    for (const phrase of passages) {
      phrase.classList.toggle('lit', phrase.dataset.axis.split(' ').includes(button.dataset.id));
    }
    explanation.textContent = button.dataset.hint;
  });
}
