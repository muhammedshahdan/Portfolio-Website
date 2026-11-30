import './styles.css';
import { contactLinks, skills } from './content.ts';
import { initEffects } from './effects.ts';
import { initTerminal } from './terminal.ts';

const svgNamespace = 'http://www.w3.org/2000/svg';

function createContactIcon(icon: (typeof contactLinks)[number]['icon']): SVGSVGElement {
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('viewBox', icon === 'github' ? '0 0 16 16' : '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('contact-link__brand-icon');

  if (icon === 'github') {
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute(
      'd',
      'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z',
    );
    path.setAttribute('fill', 'currentColor');
    svg.append(path);
  } else if (icon === 'instagram') {
    const frame = document.createElementNS(svgNamespace, 'rect');
    frame.setAttribute('x', '3');
    frame.setAttribute('y', '3');
    frame.setAttribute('width', '18');
    frame.setAttribute('height', '18');
    frame.setAttribute('rx', '5');
    frame.setAttribute('fill', 'none');
    frame.setAttribute('stroke', 'currentColor');
    frame.setAttribute('stroke-width', '1.8');

    const lens = document.createElementNS(svgNamespace, 'circle');
    lens.setAttribute('cx', '12');
    lens.setAttribute('cy', '12');
    lens.setAttribute('r', '4');
    lens.setAttribute('fill', 'none');
    lens.setAttribute('stroke', 'currentColor');
    lens.setAttribute('stroke-width', '1.8');

    const flash = document.createElementNS(svgNamespace, 'circle');
    flash.setAttribute('cx', '17.5');
    flash.setAttribute('cy', '6.5');
    flash.setAttribute('r', '1');
    flash.setAttribute('fill', 'currentColor');
    svg.append(frame, lens, flash);
  } else {
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('d', 'M3 5.5 12 12l9-6.5M4 5h16a1 1 0 0 1 1 1v12H3V6a1 1 0 0 1 1-1Z');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.7');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
  }

  return svg;
}

const year = document.querySelector<HTMLElement>('#current-year');

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const contactLinksList = document.querySelector<HTMLDivElement>('#contact-links');

if (contactLinksList) {
  const fragment = document.createDocumentFragment();

  contactLinks.forEach(({ name, href, detail, icon, external }) => {
    const link = document.createElement('a');
    const iconContainer = document.createElement('span');
    const text = document.createElement('span');
    const label = document.createElement('span');
    const linkDetail = document.createElement('span');
    const arrow = document.createElementNS(svgNamespace, 'svg');
    const arrowPath = document.createElementNS(svgNamespace, 'path');

    link.className = 'contact-link';
    link.href = href;
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    iconContainer.className = 'contact-link__icon';
    iconContainer.append(createContactIcon(icon));
    text.className = 'contact-link__text';
    label.textContent = name;
    linkDetail.className = 'contact-link__detail';
    linkDetail.textContent = detail;
    text.append(label, linkDetail);

    arrow.setAttribute('viewBox', '0 0 16 16');
    arrow.setAttribute('aria-hidden', 'true');
    arrowPath.setAttribute('d', 'M4 12 12 4M5 4h7v7');
    arrow.append(arrowPath);

    link.append(iconContainer, text, arrow);
    fragment.append(link);
  });

  contactLinksList.replaceChildren(fragment);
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
