const startBtn = document.getElementById('startBtn');
const hero = document.getElementById('hero');
const game = document.getElementById('game');
const result = document.getElementById('result');
const arena = document.getElementById('arena');
const scoreText = document.getElementById('score');
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const loadingBox = document.getElementById('loadingBox');
const contentCard = document.getElementById('contentCard');
const secondLetterBtn = document.getElementById('secondLetterBtn');
const unlockNote = document.getElementById('unlockNote');
const readFirstBtn = document.getElementById('readFirstBtn');

let score = 0;
let energyTimer = null;

const targetScore = 12;
const energyIcons = ['⚡', '🔥', '💠', '⭐'];

startBtn.addEventListener('click', async () => {
  hero.classList.add('hidden');
  game.classList.remove('hidden');

  try {
    await music.play();
  } catch (error) {
    console.log('Autoplay ditahan browser. Musik akan jalan setelah tombol diklik lagi.');
  }

  spawnEnergy();
  energyTimer = setInterval(spawnEnergy, 850);
});

musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = 'Pause Music';
    return;
  }

  music.pause();
  musicBtn.textContent = 'Play Music';
});

function spawnEnergy() {
  if (score >= targetScore) return;

  const energy = document.createElement('div');
  energy.className = 'energy';
  energy.textContent = energyIcons[Math.floor(Math.random() * energyIcons.length)];

  const maxX = arena.clientWidth - 60;
  const maxY = arena.clientHeight - 60;

  energy.style.left = `${Math.random() * maxX}px`;
  energy.style.top = `${Math.random() * maxY}px`;

  energy.addEventListener('click', () => {
    score++;
    scoreText.textContent = score;
    energy.remove();

    if (score >= targetScore) {
      finishGame();
    }
  });

  arena.appendChild(energy);

  setTimeout(() => {
    energy.remove();
  }, 1500);
}

function finishGame() {
  clearInterval(energyTimer);

  game.classList.add('hidden');
  result.classList.remove('hidden');

  setTimeout(() => {
    loadingBox.classList.add('hidden');
    contentCard.classList.remove('hidden');
  }, 2200);
}

document.querySelectorAll('.letter-btn').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.disabled) return;

    const modal = document.getElementById(button.dataset.modal);
    const scrollArea = modal.querySelector('.letter-content');

    modal.classList.add('show');

    if (scrollArea) {
      scrollArea.scrollTop = 0;
    }
  });
});

document.querySelectorAll('.close').forEach((button) => {
  button.addEventListener('click', () => {
    button.closest('.modal').classList.remove('show');
  });
});

document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('show');
    }
  });
});

readFirstBtn.addEventListener('click', () => {
  document.getElementById('letter1').classList.remove('show');

  secondLetterBtn.disabled = false;
  secondLetterBtn.classList.remove('locked');
  secondLetterBtn.textContent = 'Buka Surat Terakhir';
  unlockNote.textContent = 'Surat terakhir sudah kebuka. Klik buat baca pesannya.';
});