
const state = { os: 'windows', port: '3000', mode: 'public' };

const installCommands = {
  windows: 'winget install --id Cloudflare.cloudflared',
  mac: 'brew install cloudflared',
  linux: 'sudo apt-get update && sudo apt-get install cloudflared'
};

const $ = (selector) => document.querySelector(selector);
const ls = (selector) => [...document.querySelectorAll(selector)];

function updateCommands() {
  #installCommand.textContent = installCommands[state.os];
  #runCommand.textContent = cloudflared tunnel --url http://localhost:;
}

#osPicker.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-os]');
  if (!button) return;
  ls('#osPicker button').forEach((item) => item.classList.toggle('active', item === button));
  state.os = button.dataset.os;
  updateCommands();
});

#port.addEventListener('input', (event) => {
  let value = event.target.value.replace(/\D/g, '').slice(0, 5);
  if (Number(value) > 65535) value = '65535';
  event.target.value = value;
  state.port = value || '3000';
  ls('.presets button').forEach((item) => item.classList.toggle('selected', item.dataset.port === value));
  updateCommands();
});

ls('.presets button').forEach((button) => button.addEventListener('click', () => {
  state.port = button.dataset.port;
  #port.value = state.port;
  ls('.presets button').forEach((item) => item.classList.toggle('selected', item === button));
  updateCommands();
}));

ls('.mode-card').forEach((button) => button.addEventListener('click', () => {
  ls('.mode-card').forEach((item) => item.classList.toggle('active', item === button));
  state.mode = button.dataset.mode;
  updateCommands();
}));

function showToast(text = 'Copy ho gaya') {
  const toast = #toast;
  toast.innerHTML = <span>?</span> ;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  showToast();
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;
  copyText(document.getElementById(button.dataset.copy).textContent.trim());
});

#simulateBtn.addEventListener('click', () => {
  const button = #simulateBtn;
  button.disabled = true;
  button.innerHTML = '<span>���</span> Tunnel check ho raha hai';
  #resultTitle.textContent = 'Secure route ban raha hai�';
  #resultText.textContent = localhost: ko relay se connect kiya ja raha hai.;
  #shareLink.classList.add('hidden');

  setTimeout(() => {
    const words = ['mint-river', 'swift-panda', 'lime-studio', 'quiet-cloud'];
    const word = words[Math.floor(Math.random() * words.length)];
    const number = Math.floor(10 + Math.random() * 89);
    #generatedUrl.textContent = https://-.trycloudflare.com;
    #resultTitle.textContent = 'Demo link ka format ready';
    #resultText.innerHTML = 'Asli working URL aapke terminal mein aayega. Neeche wala sirf preview hai.';
    #shareLink.classList.remove('hidden');
    button.disabled = false;
    button.innerHTML = '<span>?</span> Dobara preview karein';
  }, 1200);
});
