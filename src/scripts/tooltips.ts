
import { highlightDice } from './diceRoller';

export function initTooltips() {
  // 1. Загружаем словари из DOM
  const condDataEl = document.getElementById('conditions-data');
  const bonusDataEl = document.getElementById('bonuses-data');
  const abilityDataEl = document.getElementById('abilities-data');
  const weaponPropDataEl = document.getElementById('weapon-properties-data');
  const sizeDataEl = document.getElementById('sizes-data');

  const tooltipsData: Record<string, Record<string, { title: string; originalTitle: string; description: string }>> = {
    '/conditions/': condDataEl ? JSON.parse(condDataEl.textContent || '{}') : {},
    '/bonuses/': bonusDataEl ? JSON.parse(bonusDataEl.textContent || '{}') : {},
    '/abilities/': abilityDataEl ? JSON.parse(abilityDataEl.textContent || '{}') : {},
    '/weapon-properties/': weaponPropDataEl ? JSON.parse(weaponPropDataEl.textContent || '{}') : {},
    '/sizes/': sizeDataEl ? JSON.parse(sizeDataEl.textContent || '{}') : {},
  };

  const linkSelector = Object.keys(tooltipsData)
    .map((prefix) => `a[href^="${prefix}"]`)
    .join(', ');

  const tooltipEl = document.getElementById('condition-tooltip');
  if (!tooltipEl) return;

  let activeLink: HTMLAnchorElement | null = null;

  function hideTooltip() {
    tooltipEl!.classList.remove('visible');
    activeLink = null;
  }

  function positionTooltip(link: HTMLAnchorElement) {
    tooltipEl!.style.left = '0px';
    tooltipEl!.style.top = '0px';

    const rect = link.getBoundingClientRect();
    const gap = 8;

    let left = rect.left + window.scrollX + rect.width / 2 - tooltipEl!.offsetWidth / 2;
    let top = rect.top + window.scrollY - tooltipEl!.offsetHeight - gap;

    if (rect.top - tooltipEl!.offsetHeight - gap < 10) {
      top = rect.bottom + window.scrollY + gap;
    }

    const maxLeft = window.innerWidth + window.scrollX - tooltipEl!.offsetWidth - 10;
    left = Math.max(10, Math.min(left, maxLeft));

    tooltipEl!.style.left = `${left}px`;
    tooltipEl!.style.top = `${top}px`;
  }

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (target.closest('#condition-tooltip')) return;

    const link = target.closest(linkSelector) as HTMLAnchorElement | null;

    if (!link) {
      hideTooltip();
      return;
    }

    event.preventDefault();

    if (link === activeLink) {
      hideTooltip();
      return;
    }

    // 2. Определяем словарь по префиксу ссылки
    const href = link.getAttribute('href') || '';
    const prefix = Object.keys(tooltipsData).find((p) => href.startsWith(p));
    if (!prefix) return;

    const id = href.replace(prefix, '').trim();
    const item = id ? tooltipsData[prefix][id] : null;
    if (!item) return;

    tooltipEl!.innerHTML = `
      <div class="tooltip-title">${item.title} <span>(${item.originalTitle})</span></div>
      <div class="tooltip-desc">${item.description}</div>
    `;

    highlightDice(tooltipEl!);

    activeLink = link;
    positionTooltip(link);
    tooltipEl!.classList.add('visible');

    tooltipEl!.scrollTop = 0;
  });
}
