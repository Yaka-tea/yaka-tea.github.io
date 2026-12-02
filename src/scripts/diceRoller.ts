// Ищем ТОЛЬКО формулы с кубами (1d6, 2d8+4, 1d20-1, 10к6).
// Знак "/" убран, чтобы не ломать диапазоны критов вроде 1d4/19–20.
const diceRegex =
  /(?<![a-zA-Zа-яА-Я0-9])(\d+\s*[dдк]\s*\d+(?:\s*[+-]\s*\d+)?)(?![a-zA-Zа-яА-Я0-9])/gi;

export function highlightDice(rootElement: HTMLElement) {
  const walker = document.createTreeWalker(rootElement, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let node: Node | null;

  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('button, script, style, .dice-wrap, code')) continue;
    if (node.nodeValue && diceRegex.test(node.nodeValue)) {
      textNodes.push(node as Text);
    }
    diceRegex.lastIndex = 0;
  }

  textNodes.forEach((textNode) => {
    const span = document.createElement('span');
    span.innerHTML = textNode.nodeValue!.replace(
      diceRegex,
      '<span class="dice-wrap"><button type="button" class="dice-btn" data-formula="$&">$&</button><span class="dice-result"></span></span>'
    );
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

  // Если кидаем ровно 1d20 — подсвечиваем натуральную 20 и 1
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