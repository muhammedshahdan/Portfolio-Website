import './styles.css';
import { skills } from './content.ts';
import { initEffects } from './effects.ts';
import { initTerminal } from './terminal.ts';

const year = document.querySelector<HTMLElement>('#current-year');

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const skillList = document.querySelector<HTMLUListElement>('#skills-list');

if (skillList) {
  const fragment = document.createDocumentFragment();

  skills.forEach(({ name, category }, index) => {
    const item = document.createElement('li');
    const number = document.createElement('span');
    const label = document.createElement('span');
    const kind = document.createElement('span');

    item.className = 'skill-entry';
    number.className = 'skill-entry__number';
    label.className = 'skill-entry__name';
    kind.className = 'skill-entry__kind';
    number.textContent = String(index + 1).padStart(2, '0');
    label.textContent = name;
    kind.textContent = category;

    item.append(number, label, kind);
    fragment.append(item);
  });

  skillList.replaceChildren(fragment);
}

initTerminal();
initEffects();
