// 1. Явные броски в скобках: [[Укус +14]], [[Стойкость -2]], [[Скрытая атака|4d6]]
// 2. Обычные формулы кубов: 3d4+13, 1d6, 10к6
const tokenRegex =
  /\[\[([^[\]]+)\]\]|(?<![a-zA-Zа-яА-Я0-9])(\d+\s*[dдк]\s*\d+(?:\s*[+-]\s*\d+)?)(?![a-zA-Zа-яА-Я0-9])/gi;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseCustomRoll(raw: string): { label: string; formula: string } {
  // Поддержка явной формулы через "|", например: [[Скрытая атака|4d6]]
  const pipeIndex = raw.indexOf('|');
  if (pipeIndex !== -1) {
    return {
      label: raw.slice(0, pipeIndex).trim(),
      formula: raw.slice(pipeIndex + 1).trim(),
    };
  }

  const label = raw.trim();
  // Ищем модификатор (+14, -2, а также длинный минус – / − из PDF)
  const modMatch = label.match(/([+\-–−])\s*(\d+)/);
  if (modMatch) {
    const sign = modMatch[1] === '+' ? '+' : '-';
    return { label, formula: `1d20${sign}${modMatch[2]}` };
  }

  // Если модификатора нет (например, [[Проверка]]) — кидаем чистый 1d20
  return { label, formula: '1d20' };
}

export function highlightDice(rootElement: HTMLElement) {
  const walker = document.createTreeWalker(rootElement, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let node: Node | null;

  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('button, script, style, .dice-wrap, code')) continue;
    if (node.nodeValue && tokenRegex.test(node.nodeValue)) {
      textNodes.push(node as Text);
    }
    tokenRegex.lastIndex = 0;
  }

  textNodes.forEach((textNode) => {
    const span = document.createElement('span');
    span.innerHTML = textNode.nodeValue!.replace(tokenRegex, (match, customRaw, diceFormula) => {
      if (customRaw) {
        const { label, formula } = parseCustomRoll(customRaw);
        return `<span class="dice-wrap"><button type="button" class="dice-btn dice-btn-text" data-formula="${escapeHtml(formula)}">${escapeHtml(label)}</button><span class="dice-result"></span></span>`;
      }
      if (diceFormula) {
        return `<span class="dice-wrap"><button type="button" class="dice-btn" data-formula="${diceFormula.trim()}">${diceFormula}</button><span class="dice-result"></span></span>`;
      }
      return match;
    });
    textNode.replaceWith(...span.childNodes);
  });
}

function rollFormula(formula: string): { text: string; crit: 'none' | 'success' | 'fail' } {
  const match = formula.match(/(\d+)\s*[dдк]\s*(\d+)(?:\s*([+-])\s*(\d+))?/i);
  if (!match) return { text: '?', crit: 'none' };

  const count = parseInt(match[1], 10);
  const sides = parseInt(match[2], 10);
  const operator = match[3];
  const modifier = match[4] ? parseInt(match[4], 10) : 0;

  let sum = 0;
  let firstRoll = 0;
  for (let i = 0; i < count; i++) {
    const r = Math.floor(Math.random() * sides) + 1;
    if (i === 0) firstRoll = r;
    sum += r;
  }

  let total = sum;
  if (operator === '+') total += modifier;
  if (operator === '-') total -= modifier;

  let crit: 'none' | 'success' | 'fail' = 'none';
  if (count === 1 && sides === 20) {
    if (firstRoll === 20) crit = 'success';
    if (firstRoll === 1) crit = 'fail';
  }

  return { text: String(total), crit };
}

export function initDiceRoller() {
  const mainEl = document.querySelector('main');
  if (mainEl) highlightDice(mainEl);

  document.addEventListener('click', (event) => {
    const btn = (event.target as HTMLElement).closest('.dice-btn') as HTMLElement | null;
    if (!btn) return;

    const formula = btn.dataset.formula;
    const resultEl = btn.nextElementSibling as HTMLElement | null;

    if (!formula || !resultEl || !resultEl.classList.contains('dice-result')) return;

    const res = rollFormula(formula);
    resultEl.textContent = ` = ${res.text}`;
    resultEl.classList.remove('crit-success', 'crit-fail');
    if (res.crit === 'success') resultEl.classList.add('crit-success');
    if (res.crit === 'fail') resultEl.classList.add('crit-fail');
  });
}