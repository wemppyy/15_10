const elements = [
    document.getElementById('first'),
    document.getElementById('second'),
    document.getElementById('third')
];
const next = document.getElementById('next');

let currentIndex = 0;

next.addEventListener('click', () => {
    elements[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % elements.length;
    elements[currentIndex].classList.add('active');
});
