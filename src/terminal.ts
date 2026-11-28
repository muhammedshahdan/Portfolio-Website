export function initTerminal(): void {
  const output = document.querySelector<HTMLElement>('#terminal-output');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!output || motionPreference.matches) {
    return;
  }

  const text = output.dataset.text;

  if (!text) {
    return;
  }

  const characters = Array.from(text);
  let index = 0;
  let timer = 0;

  output.textContent = '';
  output.classList.add('terminal-output__typed--active');

  const finishTyping = (): void => {
    if (!motionPreference.matches) {
      return;
    }

    window.clearTimeout(timer);
    output.textContent = text;
    output.classList.remove('terminal-output__typed--active');
    motionPreference.removeEventListener('change', finishTyping);
  };

  const typeNextCharacter = (): void => {
    if (index >= characters.length) {
      output.classList.remove('terminal-output__typed--active');
      motionPreference.removeEventListener('change', finishTyping);
      return;
    }

    output.textContent += characters[index];
    index += 1;
    timer = window.setTimeout(typeNextCharacter, 44);
  };

  motionPreference.addEventListener('change', finishTyping);
  timer = window.setTimeout(typeNextCharacter, 260);
}
