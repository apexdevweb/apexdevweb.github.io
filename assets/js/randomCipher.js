const CIPHER_SYMBOLE = "!@#$%^&*()-_=+<>?/[]{}";
const START_DELAY = 3000;

function randomSymbole() {
  return CIPHER_SYMBOLE[Math.floor(Math.random() * CIPHER_SYMBOLE.length)];
}

function initCipher() {
  const textA = "SCRIPT'ENJOYER";
  const textB = "APEXDEVWEB@GMAIL.COM";
  const cipherEl = document.getElementById("ciphing");

  cipherEl.innerHTML = textA
    .split("")
    .map((char) => `<span class="cipher-char">${char}</span>`)
    .join("");

  runFullCycle(cipherEl, textA, textB, textA);
}

// Phase 1 : après une pause, chaque lettre devient un symbole, dans l'ordre
function runFullCycle(cipherEl, textA, textB, currentText, speed = 200) {
  setTimeout(() => {
    const spans = cipherEl.querySelectorAll(".cipher-char");
    let index = 0;

    const revealInterval = setInterval(() => {
      if (index >= spans.length) {
        clearInterval(revealInterval);
        runSymbolCycles(cipherEl, spans, textA, textB, currentText);
        return;
      }
      swapChar(spans[index], randomSymbole());
      index++;
    }, speed);
  }, START_DELAY);
}

// Phase 2 : les symboles changent encore une fois, puis on passe au texte suivant
function runSymbolCycles(cipherEl, spans, textA, textB, currentText) {
  let index = 0;

  const symbolInterval = setInterval(() => {
    swapChar(spans[index], randomSymbole());
    index++;

    if (index >= spans.length) {
      clearInterval(symbolInterval);
      const nextText = currentText === textA ? textB : textA;

      // on attend la fin du dernier fondu (200 ms) avant la transition
      setTimeout(() => {
        transitionToText(cipherEl, nextText, () => {
          runFullCycle(cipherEl, textA, textB, nextText, 50);
        });
      }, 250);
    }
  }, 150);
}

// Phase 3 : transition lettre par lettre, même si les longueurs diffèrent
function transitionToText(cipherEl, nextText, callback) {
  const spans = Array.from(cipherEl.querySelectorAll(".cipher-char"));
  const maxLength = Math.max(spans.length, nextText.length);
  let index = 0;

  const transitionInterval = setInterval(() => {
    if (index >= maxLength) {
      clearInterval(transitionInterval);
      callback();
      return;
    }

    if (index < spans.length && index < nextText.length) {
      // position commune : remplacement normal
      swapChar(spans[index], nextText[index]);
    } else if (index < nextText.length) {
      // nouveau texte plus long : on ajoute une lettre en fondu
      const newSpan = document.createElement("span");
      newSpan.className = "cipher-char cipher-char--fade";
      newSpan.textContent = nextText[index];
      cipherEl.appendChild(newSpan);

      // double frame pour que le navigateur affiche d'abord l'état caché
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          newSpan.classList.remove("cipher-char--fade");
        });
      });
    } else {
      // nouveau texte plus court : on retire la lettre en trop
      const span = spans[index];
      span.classList.add("cipher-char--fade");
      setTimeout(() => span.remove(), 200);
    }

    index++;
  }, 100);
}

function swapChar(span, newValue) {
  span.classList.add("cipher-char--fade");
  setTimeout(() => {
    span.textContent = newValue;
    span.classList.remove("cipher-char--fade");
  }, 200);
}

initCipher();