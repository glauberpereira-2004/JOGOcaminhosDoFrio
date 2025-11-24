import { Game } from './src/index.js';

const init = () => {
  const game = new Game();

  const firstBtn = document.querySelector('.city-btn');
  changeScene(1, firstBtn);
};



// Cache das imagens para evitar delay no primeiro clique
const backgrounds = [
  '', // índice 0 não usado
  'assets/areia-bg.png',
  'assets/piloes-bg.png',
  'assets/matinhas-bg.png',
  'assets/solanea-bg.jpg',
  'assets/borborema-bg.jpg',
  'assets/serraria-bg.jpg',
  'assets/remigio-bg.jpg',
  'assets/bananeiras-bg.jpg',
  'assets/alagoa-grande-bg.jpg',
  'assets/alagoa-nova-bg.png'
];

const cityNames = [
  '', // índice 0 não usado
  'Areia',
  'Pilões',
  'Matinhas',
  'Solânea',
  'Borborema',
  'Serraria',
  'Remígio',
  'Bananeiras',
  'Alagoa Grande',
  'Alagoa Nova'
];



// Pré-carregar imagens na memória
backgrounds.forEach(src => {
  if (src) {
    const img = new Image();
    img.src = src;
  }
});



function changeScene(sceneId, button) {
  const gameSection = document.querySelector('.game');
  const cityNameEl = document.querySelector('.city-name');

  if (gameSection && backgrounds[sceneId]) {
    gameSection.style.backgroundImage = `url(${backgrounds[sceneId]})`;
  }

  // Atualiza o nome da cidade
  if (cityNameEl && cityNames[sceneId]) {
    cityNameEl.textContent = cityNames[sceneId];
  }

  // Remove active de todos os botões
  const buttons = document.querySelectorAll('.city-btn');
  buttons.forEach(btn => btn.classList.remove('active'));

  // Adiciona active no botão clicado
  if (button) {
    button.classList.add('active');
  }
}





window.onload = init;
window.changeScene = changeScene;
