const kittenData = [
  { name: "Luna", color: "#ffd1dc", personality: "soñadora" },
  { name: "Nube", color: "#d4f4ff", personality: "juguetona" },
  { name: "Milo", color: "#ffe9b8", personality: "curioso" },
  { name: "Canela", color: "#e2d2ff", personality: "mimoso" },
];

const state = {
  coins: 0,
  hearts: 5,
  adopted: [],
  selected: null,
  musicOn: false,
  decor: {
    walls: "Rosa algodón",
    floor: "Madera clara",
    light: "Luz dorada",
  },
};

const coinsEl = document.querySelector("#coins");
const heartsEl = document.querySelector("#hearts");
const kittensEl = document.querySelector("#kittens");
const resultEl = document.querySelector("#gameResult");
const selectedKittenText = document.querySelector("#selectedKittenText");
const animationText = document.querySelector("#animationText");
const housePreview = document.querySelector("#housePreview");

function updateHUD() {
  coinsEl.textContent = state.coins;
  heartsEl.textContent = state.hearts;
}

function renderHouse() {
  housePreview.innerHTML = `
    <strong>Decoración actual</strong>
    <p>🧱 Paredes: ${state.decor.walls}</p>
    <p>🪵 Piso: ${state.decor.floor}</p>
    <p>💡 Luz: ${state.decor.light}</p>
    <p>Tu casita brilla con magia acogedora ✨</p>
  `;
}

function selectKitten(name) {
  state.selected = name;
  const current = state.adopted.find((k) => k.name === name);
  selectedKittenText.textContent = `Personalizando a ${name} (${current.personality}). ${current.bow}, ${current.hat}, ${current.scarf}.`;
}

function adoptKitten(kitten) {
  if (state.adopted.some((k) => k.name === kitten.name)) {
    selectedKittenText.textContent = `${kitten.name} ya vive en tu casita 💕`;
    return;
  }

  state.adopted.push({
    ...kitten,
    bow: "Sin moño",
    hat: "Sin sombrero",
    scarf: "Sin bufanda",
  });
  state.hearts += 2;
  state.coins += 25;
  updateHUD();
  selectKitten(kitten.name);
}

function renderKittens() {
  kittensEl.innerHTML = "";
  kittenData.forEach((kitten) => {
    const card = document.createElement("article");
    card.className = "kitten-card";
    card.innerHTML = `
      <span class="kitten-avatar" style="background:${kitten.color}"></span>
      <h3>${kitten.name}</h3>
      <p>Color pastel y personalidad ${kitten.personality}.</p>
      <button>Adoptar / Seleccionar</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      if (state.adopted.some((k) => k.name === kitten.name)) {
        selectKitten(kitten.name);
      } else {
        adoptKitten(kitten);
      }
    });

    kittensEl.appendChild(card);
  });
}

function updateAccessory(type, value) {
  if (!state.selected) {
    selectedKittenText.textContent = "Primero adopta y selecciona un gatito 🐾";
    return;
  }

  const kitty = state.adopted.find((k) => k.name === state.selected);
  kitty[type] = value;
  state.coins += 5;
  updateHUD();
  selectKitten(kitty.name);
}

function playMiniGame(game) {
  const rewards = {
    butterflies: { coins: 15, hearts: 1, text: "¡Atrapaste mariposas brillantes!" },
    yarn: { coins: 12, hearts: 2, text: "¡Qué vueltas tan adorables con la lana!" },
    clouds: { coins: 18, hearts: 1, text: "¡Saltitos entre nubes de azúcar logrados!" },
  };

  const reward = rewards[game];
  state.coins += reward.coins;
  state.hearts += reward.hearts;
  updateHUD();
  resultEl.textContent = `${reward.text} +${reward.coins} monedas y +${reward.hearts} corazones 💖`;
}

document.querySelectorAll("[data-game]").forEach((btn) => {
  btn.addEventListener("click", () => playMiniGame(btn.dataset.game));
});

["bow", "hat", "scarf"].forEach((item) => {
  document.querySelector(`#${item}Select`).addEventListener("change", (e) => {
    const key = item === "bow" ? "bow" : item === "hat" ? "hat" : "scarf";
    updateAccessory(key, e.target.value);
  });
});

document.querySelector("#musicToggle").addEventListener("click", (e) => {
  state.musicOn = !state.musicOn;
  e.target.textContent = state.musicOn ? "🎶 Lo-fi sonando" : "🎵 Activar lo-fi";

  if (state.musicOn) {
    if (!window.audioCtx) window.audioCtx = new AudioContext();
    const ctx = window.audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.value = 220;
    gain.gain.value = 0.02;

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    setTimeout(() => {
      osc.frequency.setValueAtTime(261.63, ctx.currentTime);
    }, 500);

    setTimeout(() => {
      osc.stop();
    }, 1500);
  }
});

document.querySelector("#purrBtn").addEventListener("click", () => {
  animationText.textContent = "Prrrr... tus gatitos ronronean felices en cámara lenta 🌸";
  state.hearts += 1;
  updateHUD();
});

document.querySelector("#eyesBtn").addEventListener("click", () => {
  animationText.textContent = "Sus ojitos brillan como estrellitas mágicas ✨👀";
  state.coins += 8;
  updateHUD();
});

document.querySelector("#danceBtn").addEventListener("click", () => {
  animationText.textContent = "Se mueven suavemente al ritmo lo-fi, súper cute 💫";
  state.coins += 4;
  state.hearts += 1;
  updateHUD();
});

[
  ["#wallSelect", "walls"],
  ["#floorSelect", "floor"],
  ["#lightSelect", "light"],
].forEach(([selector, key]) => {
  document.querySelector(selector).addEventListener("change", (e) => {
    state.decor[key] = e.target.value;
    renderHouse();
  });
});

renderKittens();
renderHouse();
updateHUD();
