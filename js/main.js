
const burger = document.querySelector('.burger');
const navList = document.querySelector('.header__list');

burger.addEventListener('click', () => {
  navList.classList.toggle('active');
});

const hero = document.querySelector('.hero');
const images = [
  'images/back1.svg',
  'images/back2.jpg',
  'images/back3.png',
  'images/back4.webp',
  'images/back5.webp'
];

let index = 0;

function changeBackground() {
  hero.style.backgroundImage = `url(${images[index]})`;
  index = (index + 1) % images.length;
}

changeBackground();
setInterval(changeBackground, 3000);
