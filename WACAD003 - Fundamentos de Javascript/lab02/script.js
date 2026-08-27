const displayedImage = document.querySelector('.displayed-img');
const thumbBar = document.querySelector('.thumb-bar');
const btn = document.querySelector('button');
const overlay = document.querySelector('.overlay');

const imagens = [
  'imagens/imagem1.jpg',
  'imagens/imagem2.jpg',
  'imagens/imagem3.jpg',
  'imagens/imagem4.jpg'
];

const altText = [
  'Katniss Everdeen - O Tordo',
  'Snow e Lucy Gray',
  'Katniss e Peeta olhando o horizonte',
  'Tributos do Massacre Quaternário'
];

for (let i = 0; i < imagens.length; i++) {
  const newImage = document.createElement('img');

  newImage.setAttribute('src', imagens[i]);
  newImage.setAttribute('alt', altText[i]);
  
  newImage.onclick = function (event) {
    const imageSrc = event.target.getAttribute('src');
    const imageAlt = event.target.getAttribute('alt');
    displayImage(imageSrc, imageAlt);
  };
  
  thumbBar.appendChild(newImage);
}

function displayImage(src, alt) {
  displayedImage.setAttribute('src', src);
  displayedImage.setAttribute('alt', alt);
}

btn.addEventListener('click', () => {
  const btnClass = btn.getAttribute('class');

  if (btnClass === 'dark') {
    btn.setAttribute('class', 'light');
    btn.textContent = 'Clarear';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
  } else {
    btn.setAttribute('class', 'dark');
    btn.textContent = 'Escurecer';
    overlay.style.backgroundColor = 'rgba(0,0,0,0)';
  }
});