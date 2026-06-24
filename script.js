const steps = [
  {
    image: 'images/step00-main-page.jpg',
    instruction: 'What do you click next?',
    alt: 'Tuya home screen main page before opening add menu',
    hotspot: { x: 93, y: 2.7, w: 5, h: 4.5 }
  },
  {
    image: 'images/step01-add-device.jpg',
    instruction: 'What do you click next?',
    alt: 'Tuya home screen with menu open',
    hotspot: { x: 72, y: 6.5, w: 26, h: 5.5 }
  },
  {
    image: 'images/step02-wait-discovery.jpg',
    instruction: 'Wait for the next screen.',
    alt: 'Add Device screen waiting for nearby devices',
    hotspot: { x: 0, y: 0, w: 0, h: 0 },
    auto: true,
    waitMs: 3500
  },
  {
    image: 'images/step03-device-discovered.jpg',
    instruction: 'What do you click next?',
    alt: 'Add Device screen showing Door Sensor discovered',
    hotspot: { x: 2, y: 19, w: 16, h: 12 }
  },
  {
    image: 'images/step04-device-added.jpg',
    instruction: 'What do you click next?',
    alt: 'Door Sensor added successfully screen',
    hotspot: { x: 4, y: 88.5, w: 92, h: 7 }
  },
  {
    image: 'images/step05-home-page.jpg',
    instruction: 'What do you click next?',
    alt: 'Tuya home page showing Door Sensor added',
    hotspot: { x: 50, y: 9, w: 47, h: 12 }
  },
  {
    image: 'images/step07-device-page.jpg',
    instruction: 'What do you click next?',
    alt: 'Door Sensor device page before physical door is opened',
    hotspot: { x: 0, y: 0, w: 0, h: 0 },
    externalDoor: {
      image: 'images/physical-door-closed.svg',
      label: 'Physical door'
    }
  },
  {
    image: 'images/step08-device-event-detected.jpg',
    instruction: 'What do you click next?',
    alt: 'Door Sensor page showing opened notification',
    hotspot: { x: 4, y: 6, w: 92, h: 10 }
  },
  {
    image: 'images/step07-device-page.jpg',
    instruction: 'What do you click next?',
    alt: 'Door Sensor device page before physical door is closed',
    hotspot: { x: 0, y: 0, w: 0, h: 0 },
    externalDoor: {
      image: 'images/physical-door-open.svg',
      label: 'Physical door'
    }
  },
  {
    image: 'images/step07-device-page.jpg',
    instruction: 'What do you click next?',
    alt: 'Door Sensor page with simulated closed notification',
    hotspot: { x: 4, y: 6, w: 92, h: 10 },
    banner: 'The sensor is closed'
  },
  {
    image: 'images/step07-device-page.jpg',
    instruction: 'Practice complete.',
    alt: 'Door Sensor device page after testing is complete',
    hotspot: { x: 0, y: 0, w: 0, h: 0 },
    done: true
  }
]

const screen = document.getElementById('screen');
const hotspot = document.getElementById('hotspot');
const instruction = document.getElementById('instruction');
const stepLabel = document.getElementById('stepLabel');
const progressBar = document.getElementById('progressBar');
const backBtn = document.getElementById('backBtn');
const resetBtn = document.getElementById('resetBtn');
const phone = document.getElementById('phone');
const toast = document.getElementById('toast');
const connectingOverlay = document.getElementById('connectingOverlay');
const skipBtn = document.getElementById('skipBtn');
const simulatedBanner = document.getElementById('simulatedBanner');
const simulatedBannerText = document.getElementById('simulatedBannerText');
const completionOverlay = document.getElementById('completionOverlay');
const externalDoor = document.getElementById('externalDoor');
const externalDoorImg = document.getElementById('externalDoorImg');
const externalDoorLabel = document.getElementById('externalDoorLabel');

let current = 0;
let autoTimer = null;
let toastTimer = null;

function renderStep() {
  clearTimeout(autoTimer);
  const step = steps[current];

  screen.src = step.image;
  screen.alt = step.alt;
  screen.classList.remove('physical-screen');
  instruction.textContent = step.instruction;
  stepLabel.textContent = `Step ${current + 1} of ${steps.length}`;
  progressBar.style.width = `${((current + 1) / steps.length) * 100}%`;
  backBtn.disabled = current === 0;

  hotspot.classList.remove('show');
  connectingOverlay.classList.remove('visible');
  simulatedBanner.classList.remove('visible');
  completionOverlay.classList.remove('visible');
  externalDoor.classList.remove('visible', 'show');
  externalDoor.setAttribute('aria-hidden', 'true');

  if (step.externalDoor) {
    externalDoorImg.src = step.externalDoor.image;
    externalDoorLabel.textContent = step.externalDoor.label;
    externalDoor.classList.add('visible');
    externalDoor.setAttribute('aria-hidden', 'false');
  }

  if (step.banner) {
    simulatedBannerText.textContent = step.banner;
    simulatedBanner.classList.add('visible');
  }

  if (step.done) {
    completionOverlay.classList.add('visible');
  }

  setHotspot(step.hotspot);
  const isClickable = !step.done && !step.auto && !step.externalDoor;
  hotspot.style.display = isClickable ? 'block' : 'none';

  if (step.fullClick) {
    hotspot.classList.add('transparent-full-click');
  } else {
    hotspot.classList.remove('transparent-full-click');
  }

  phone.classList.remove('physical-mode');

  if (step.auto) {
    connectingOverlay.classList.add('visible');
    autoTimer = setTimeout(nextStep, step.waitMs || 3500);
  }
}

function setHotspot(area) {
  hotspot.style.left = `${area.x}%`;
  hotspot.style.top = `${area.y}%`;
  hotspot.style.width = `${area.w}%`;
  hotspot.style.height = `${area.h}%`;
}

function nextStep() {
  if (current < steps.length - 1) {
    current += 1;
    renderStep();
  }
}

function previousStep() {
  if (current > 0) {
    current -= 1;
    renderStep();
  }
}

function restart() {
  current = 0;
  renderStep();
  showToast('Demo restarted');
}


function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 1800);
}

hotspot.addEventListener('click', nextStep);
simulatedBanner.addEventListener('click', () => {
  const step = steps[current];
  if (step.banner) nextStep();
});
externalDoor.addEventListener('click', () => {
  const step = steps[current];
  if (step.externalDoor) nextStep();
});
backBtn.addEventListener('click', previousStep);
resetBtn.addEventListener('click', restart);
skipBtn.addEventListener('click', nextStep);
completionOverlay.addEventListener('click', restart);

phone.addEventListener('click', (event) => {
  if (event.target === hotspot || event.target === skipBtn || event.target === completionOverlay || event.target.closest('#simulatedBanner')) return;
  const step = steps[current];
  if (!step.done && !step.auto) {
    showToast('Try again.');
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') nextStep();
  if (event.key === 'ArrowLeft') previousStep();
});

renderStep();
