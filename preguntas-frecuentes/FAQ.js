document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const desc = card.querySelector('.card-description');
    if (card.classList.contains('abierto')) {
      desc.style.maxHeight = null;
      card.classList.remove('abierto');
    } else {
      desc.style.maxHeight = desc.scrollHeight + 'px';
      card.classList.add('abierto');
    }
  });
});
