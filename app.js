/* ==========================================================================
   8-Bit Retro Arcade Engine
   ========================================================================== */

// 16x16 Pixel Art SVGs for the arena stage
const SVG_TEMPLATES = {
  rock: `
    <svg viewBox="0 0 16 16" class="stage-svg" shape-rendering="crispEdges">
      <path d="M 4 3 h 8 v 2 h 2 v 6 h -2 v 2 h -8 v -2 h -2 v -6 h 2 Z" fill="#000" />
      <path d="M 5 4 h 6 v 2 h 2 v 4 h -2 v 2 h -6 v -2 h -2 v -4 h 2 Z" fill="#8c8c94" />
      <rect x="5" y="4" width="3" height="2" fill="#c0c0c8" />
      <rect x="5" y="6" width="1" height="4" fill="#c0c0c8" />
      <rect x="8" y="8" width="3" height="2" fill="#585860" />
    </svg>
  `,
  paper: `
    <svg viewBox="0 0 16 16" class="stage-svg" shape-rendering="crispEdges">
      <path d="M 3 2 h 8 v 3 h 3 v 9 h -11 Z" fill="#000" />
      <path d="M 4 3 h 6 v 2 h 2 v 8 h -8 Z" fill="#f5deb3" />
      <path d="M 10 3 h 2 v 2 h -2 Z" fill="#cfae96" />
      <rect x="5" y="6" width="6" height="1" fill="#e07a5f" opacity="0.7" />
      <rect x="5" y="8" width="6" height="1" fill="#e07a5f" opacity="0.7" />
      <rect x="5" y="10" width="6" height="1" fill="#e07a5f" opacity="0.7" />
    </svg>
  `,
  scissor: `
    <svg viewBox="0 0 16 16" class="stage-svg" shape-rendering="crispEdges">
      <rect x="1" y="9" width="5" height="5" fill="#000" />
      <rect x="10" y="9" width="5" height="5" fill="#000" />
      <rect x="2" y="10" width="3" height="3" fill="#ff3366" />
      <rect x="11" y="10" width="3" height="3" fill="#ff3366" />
      <rect x="3" y="11" width="1" height="1" fill="#fff" />
      <rect x="12" y="11" width="1" height="1" fill="#fff" />
      <path d="M 5 8 l 4 -5 h 2 l -4 5 Z" fill="#000" />
      <path d="M 11 8 l -4 -5 h -2 l 4 5 Z" fill="#000" />
      <path d="M 5 8 l 3 -4 h 1 l -3 4 Z" fill="#e0e0e0" />
      <path d="M 11 8 l -3 -4 h -1 l 3 4 Z" fill="#a0a0a0" />
      <rect x="7" y="7" width="2" height="2" fill="#000" />
      <rect x="7" y="7" width="1" height="1" fill="#ffcc00" />
    </svg>
  `
};

/* ==========================================================================
   8-Bit NES Chiptune Audio Synthesizer
   ========================================================================== */
class AudioSynth {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playHover() {
    if (!this.soundEnabled) return;
    this.init();
    const time = this.ctx.currentTime;
    
    // Quick square wave blip
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(600, time);
    
    gain.gain.setValueAtTime(0.015, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(time);
    osc.stop(time + 0.04);
  }

  playSelect() {
    if (!this.soundEnabled) return;
    this.init();
    const time = this.ctx.currentTime;
    
    // Laser sweep down
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(800, time);
    osc.frequency.exponentialRampToValueAtTime(150, time + 0.12);
    
    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(time);
    osc.stop(time + 0.12);
  }

  playWin() {
    if (!this.soundEnabled) return;
    this.init();
    const time = this.ctx.currentTime;
    
    // Classic Mario stage clear arpeggio (C5 -> E5 -> G5 -> C6)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, time + idx * 0.08);
      
      gain.gain.setValueAtTime(0.035, time + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + idx * 0.08 + 0.16);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(time + idx * 0.08);
      osc.stop(time + idx * 0.08 + 0.16);
    });
  }

  playLose() {
    if (!this.soundEnabled) return;
    this.init();
    const time = this.ctx.currentTime;
    
    // Falling game over theme
    const notes = [392.00, 349.23, 311.13, 220.00]; // G4 -> F4 -> D#4 -> A3
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, time + idx * 0.12);
      
      gain.gain.setValueAtTime(0.04, time + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + idx * 0.12 + 0.22);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(time + idx * 0.12);
      osc.stop(time + idx * 0.12 + 0.22);
    });
  }

  playTie() {
    if (!this.soundEnabled) return;
    this.init();
    const time = this.ctx.currentTime;
    
    // Neutral beep sweep
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(350, time);
    osc.frequency.setValueAtTime(350, time + 0.05);
    
    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(time);
    osc.stop(time + 0.1);
  }

  playWrong() {
    if (!this.soundEnabled) return;
    this.init();
    const time = this.ctx.currentTime;
    
    // Low buzzer
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, time);
    
    gain.gain.setValueAtTime(0.06, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(time);
    osc.stop(time + 0.2);
  }
}

const synth = new AudioSynth();

/* ==========================================================================
   State & UI Variables
   ========================================================================== */

let gameMode = 'classic'; 
let scores = { player: 0, cpu: 0, ties: 0 };
let secretHand = ''; 
let guessCount = 0; 
let isProcessing = false; 

// Hearts lives (out of 5)
let playerLives = 5;
let cpuLives = 5;
const MAX_LIVES = 5;

// DOM Elements
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
const modeBtns = document.querySelectorAll('.mode-btn');
const modeDesc = document.getElementById('modeDescription');
const playerStage = document.querySelector('.player-stage');
const cpuStage = document.querySelector('.cpu-stage');
const playerHandPlaceholder = document.getElementById('playerHandPlaceholder');
const cpuHandPlaceholder = document.getElementById('cpuHandPlaceholder');
const choiceCards = document.querySelectorAll('.choice-card');
const resultBanner = document.getElementById('resultBanner');
const resultText = document.getElementById('resultText');
const resultDetail = document.getElementById('resultDetail');
const scorePlayer = document.getElementById('scorePlayer');
const scoreCpu = document.getElementById('scoreCpu');
const scoreTies = document.getElementById('scoreTies');
const resetScoresBtn = document.getElementById('resetScores');
const logsContainer = document.getElementById('logsContainer');
const soundToggle = document.getElementById('soundToggle');
const soundIcon = document.getElementById('soundIcon');
const rulesBtn = document.getElementById('rulesBtn');
const rulesDialog = document.getElementById('rulesDialog');
const closeRulesBtn = document.getElementById('closeRulesBtn');
const playerHearts = document.getElementById('playerHearts');
const cpuHearts = document.getElementById('cpuHearts');
const restartGameBtn = document.getElementById('restartGameBtn');

// Initialize Custom Cursor
window.addEventListener('mousemove', (e) => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  setTimeout(() => {
    cursorTrail.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
  }, 50);
});

// Sound Toggle
soundToggle.addEventListener('click', () => {
  synth.init();
  synth.soundEnabled = !synth.soundEnabled;
  if (synth.soundEnabled) {
    soundIcon.className = 'bi bi-volume-up-fill';
  } else {
    soundIcon.className = 'bi bi-volume-mute-fill';
  }
  synth.playSelect();
});

// Rules Dialog
rulesBtn.addEventListener('click', () => {
  synth.playSelect();
  rulesDialog.showModal();
});
closeRulesBtn.addEventListener('click', () => {
  synth.playSelect();
  rulesDialog.close();
});
rulesDialog.addEventListener('click', (e) => {
  const rect = rulesDialog.getBoundingClientRect();
  const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
    rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
  if (!isInDialog) {
    rulesDialog.close();
  }
});

// Restart Game Click
restartGameBtn.addEventListener('click', () => {
  synth.playSelect();
  resetLives();
  resetRound();
});

// Choice Cards Hover Tick
choiceCards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    synth.playHover();
  });
});

/* ==========================================================================
   Hearts Renderer Helper
   ========================================================================== */
function renderHearts(container, count) {
  let html = '';
  for (let i = 0; i < MAX_LIVES; i++) {
    if (i < count) {
      html += '<span class="pixel-heart">❤️</span>';
    } else {
      html += '<span class="pixel-heart empty">🖤</span>';
    }
  }
  container.innerHTML = html;
}

/* ==========================================================================
   Core Game Loops
   ========================================================================== */

// Mode Switcher
modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (isProcessing) return;
    synth.playSelect();
    
    modeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    gameMode = btn.dataset.mode;
    
    if (gameMode === 'classic') {
      modeDesc.innerText = 'DUEL TO THE DEATH! FIRST TO DESTRUCT THE CPU\'S 5 LIVES WINS!';
    } else {
      modeDesc.innerText = 'GUESS HAND: THE CPU HAS LOCKED A WEAPON. DEFEAT THE GUESS TO SURVIVE!';
    }
    
    resetRound();
    resetLives();
  });
});

function pad(num) {
  return num.toString().padStart(2, '0');
}

// Reset Scores & Lives
resetScoresBtn.addEventListener('click', () => {
  synth.playSelect();
  scores = { player: 0, cpu: 0, ties: 0 };
  scorePlayer.innerText = '00';
  scoreCpu.innerText = '00';
  scoreTies.innerText = '0';
  logsContainer.innerHTML = '<div class="empty-logs">ROM REBOOTED. STATS CLEARED.</div>';
  resetLives();
  resetRound();
});

function resetLives() {
  playerLives = MAX_LIVES;
  cpuLives = MAX_LIVES;
  renderHearts(playerHearts, playerLives);
  renderHearts(cpuHearts, cpuLives);
}

function resetRound() {
  playerHandPlaceholder.innerHTML = '<div class="placeholder-icon">?</div>';
  cpuHandPlaceholder.innerHTML = '<div class="placeholder-icon">?</div>';
  
  playerStage.className = 'arena-card player-stage';
  cpuStage.className = 'arena-card cpu-stage';
  
  resultBanner.classList.add('hidden');
  restartGameBtn.classList.add('hidden');
  isProcessing = false;
  
  if (gameMode === 'guess') {
    const choices = ['rock', 'paper', 'scissor'];
    secretHand = choices[Math.floor(Math.random() * 3)];
    guessCount = 0;
  }
}

// match logger
function logRound(type, text) {
  const empty = logsContainer.querySelector('.empty-logs');
  if (empty) empty.remove();
  
  const now = new Date();
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  
  const row = document.createElement('div');
  row.className = `log-row ${type}`;
  row.innerHTML = `
    <span class="log-text">${text}</span>
    <span class="log-time">${timeStr}</span>
  `;
  
  logsContainer.insertBefore(row, logsContainer.firstChild);
  if (logsContainer.children.length > 15) {
    logsContainer.lastChild.remove();
  }
}

// Sprite particle burst
function triggerRetroParticles(container) {
  const rect = container.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('span');
    p.style.position = 'absolute';
    p.style.left = `${centerX}px`;
    p.style.top = `${centerY}px`;
    p.style.color = Math.random() > 0.5 ? 'var(--accent-yellow)' : 'var(--accent-green)';
    p.style.fontFamily = 'var(--font-arcade)';
    p.style.fontSize = '0.7rem';
    p.style.pointerEvents = 'none';
    p.innerText = '■'; // Solid retro square pixel!
    
    const angle = Math.random() * Math.PI * 2;
    const distance = 30 + Math.random() * 60;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    container.appendChild(p);
    
    p.animate([
      { transform: 'translate(0, 0) scale(1.5)', opacity: 1 },
      { transform: `translate(${tx}px, ${ty}px) scale(0.2)`, opacity: 0 }
    ], {
      duration: 600,
      easing: 'steps(4, end)', // Blocky motion progression
      fill: 'forwards'
    });
    
    setTimeout(() => p.remove(), 700);
  }
}

// Choice Click
choiceCards.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (isProcessing) return;
    
    // Check if game complete (zero lives) and force reset
    if (playerLives <= 0 || cpuLives <= 0) {
      resetLives();
      resetRound();
      return;
    }
    
    const playerChoice = btn.dataset.choice;
    if (gameMode === 'classic') {
      runClassicRound(playerChoice);
    } else {
      runGuessRound(playerChoice);
    }
  });
});

/* ==========================================================================
   Classic Duel Game Mode Loop
   ========================================================================== */
function runClassicRound(playerChoice) {
  isProcessing = true;
  synth.playSelect();
  
  playerHandPlaceholder.innerHTML = SVG_TEMPLATES[playerChoice];
  
  setTimeout(() => {
    const choices = ['rock', 'paper', 'scissor'];
    const cpuChoice = choices[Math.floor(Math.random() * 3)];
    
    cpuHandPlaceholder.innerHTML = SVG_TEMPLATES[cpuChoice];
    
    let outcome = ''; 
    let detail = '';
    
    if (playerChoice === cpuChoice) {
      outcome = 'draw';
      detail = `BOTH CHOSE ${playerChoice.toUpperCase()}`;
    } else if (
      (playerChoice === 'rock' && cpuChoice === 'scissor') ||
      (playerChoice === 'paper' && cpuChoice === 'rock') ||
      (playerChoice === 'scissor' && cpuChoice === 'paper')
    ) {
      outcome = 'win';
      detail = `${playerChoice.toUpperCase()} DESTROYS ${cpuChoice.toUpperCase()}`;
    } else {
      outcome = 'lose';
      detail = `${cpuChoice.toUpperCase()} DESTROYS ${playerChoice.toUpperCase()}`;
    }
    
    if (outcome === 'win') {
      cpuLives--;
      renderHearts(cpuHearts, cpuLives);
      playerStage.classList.add('winning');
      cpuStage.classList.add('losing');
      
      resultText.innerText = 'ROUND WON!';
      resultText.style.color = 'var(--accent-green)';
      
      synth.playWin();
      triggerRetroParticles(playerStage);
      logRound('win', `WIN: ${detail}`);
      
      if (cpuLives <= 0) {
        // Game complete victory!
        scores.player++;
        scorePlayer.innerText = pad(scores.player);
        resultText.innerText = 'STAGE CLEARED!';
        resultDetail.innerText = 'YOU DEFEATED THE CPU!';
        logRound('win', '>> SYSTEM ERROR: CPU DESTROYED.');
        isProcessing = true; // freeze cards
        restartGameBtn.classList.remove('hidden');
        resultBanner.classList.remove('hidden');
        return;
      }
      
    } else if (outcome === 'lose') {
      playerLives--;
      renderHearts(playerHearts, playerLives);
      playerStage.classList.add('losing');
      cpuStage.classList.add('winning');
      
      resultText.innerText = 'ROUND LOST!';
      resultText.style.color = 'var(--accent-red)';
      
      synth.playLose();
      logRound('lose', `LOSS: ${detail}`);
      
      if (playerLives <= 0) {
        // Game complete loss!
        scores.cpu++;
        scoreCpu.innerText = pad(scores.cpu);
        resultText.innerText = 'GAME OVER';
        resultDetail.innerText = 'CPU DESTRUCTED PLAYER!';
        logRound('lose', '>> SYSTEM FAIL: PLAYER DECEASED.');
        isProcessing = true; // freeze cards
        restartGameBtn.classList.remove('hidden');
        resultBanner.classList.remove('hidden');
        return;
      }
      
    } else {
      scores.ties++;
      scoreTies.innerText = scores.ties;
      
      resultText.innerText = 'DRAW';
      resultText.style.color = 'var(--text-secondary)';
      
      synth.playTie();
      logRound('draw', `TIE: ${detail}`);
    }
    
    resultDetail.innerText = detail;
    resultBanner.classList.remove('hidden');
    
    setTimeout(() => {
      if (playerLives > 0 && cpuLives > 0) {
        resetRound();
      }
    }, 2200);
    
  }, 350);
}

/* ==========================================================================
   Guess the Hand Mode Loop (Original Java Logic with Retro Lives)
   ========================================================================== */
function runGuessRound(playerChoice) {
  guessCount++;
  synth.playSelect();
  
  playerHandPlaceholder.innerHTML = SVG_TEMPLATES[playerChoice];
  
  if (playerChoice === secretHand) {
    // CORRECT GUESS!
    isProcessing = true;
    
    cpuHandPlaceholder.innerHTML = SVG_TEMPLATES[secretHand];
    
    scores.player++;
    scorePlayer.innerText = pad(scores.player);
    playerStage.classList.add('winning');
    cpuStage.classList.add('winning');
    
    resultText.innerText = 'CORRECT GUESS !!!!!';
    resultText.style.color = 'var(--accent-green)';
    resultDetail.innerText = `CPU HAD ${secretHand.toUpperCase()}! SOLVED IN ${guessCount} GUESS${guessCount > 1 ? 'ES' : ''}!`;
    resultBanner.classList.remove('hidden');
    
    synth.playWin();
    triggerRetroParticles(cpuStage);
    logRound('guess-right', `GUESS CORRECT! CPU HAD ${secretHand.toUpperCase()} (${guessCount} TRIES)`);
    
    setTimeout(() => {
      resetRound();
    }, 2800);
    
  } else {
    // WRONG GUESS!
    scores.cpu++; // Tracks total wrong guesses
    scoreCpu.innerText = pad(scores.cpu);
    playerStage.classList.add('losing');
    
    playerLives--;
    renderHearts(playerHearts, playerLives);
    
    resultText.innerText = 'WRONG GUESS';
    resultText.style.color = 'var(--accent-red)';
    resultDetail.innerText = `${playerChoice.toUpperCase()} IS INCORRECT! TRY AGAIN!`;
    resultBanner.classList.remove('hidden');
    
    synth.playWrong();
    logRound('guess-wrong', `WRONG GUESS #${guessCount}: ${playerChoice.toUpperCase()}`);
    
    if (playerLives <= 0) {
      // Out of guess lives! Game over
      isProcessing = true;
      cpuHandPlaceholder.innerHTML = SVG_TEMPLATES[secretHand];
      resultText.innerText = 'MISSION FAILED';
      resultDetail.innerText = `CPU WAS HOLDING ${secretHand.toUpperCase()}!`;
      logRound('lose', `>> GUESS OVER: CPU REVEALED ${secretHand.toUpperCase()}`);
      restartGameBtn.classList.remove('hidden');
      resultBanner.classList.remove('hidden');
      return;
    }
    
    setTimeout(() => {
      if (playerLives > 0) {
        playerHandPlaceholder.innerHTML = '<div class="placeholder-icon">?</div>';
        playerStage.className = 'arena-card player-stage';
      }
    }, 1200);
  }
}

// Initial setup
resetRound();
resetLives();
