// 离散结构考点复习站 —— 轻量交互
(function () {
  // 一键展开/收起本页所有答案
  const bar = document.createElement('div');
  bar.className = 'answer-toolbar';
  bar.innerHTML =
    '<button id="toggleAll">展开全部答案</button>' +
    '<span class="toolbar-tip">先自己思考，再核对</span>';
  bar.style.cssText =
    'display:flex;align-items:center;gap:14px;margin:0 0 18px;' +
    'font-size:13px;color:#646a73;';
  const btn = bar.querySelector('button');
  btn.style.cssText =
    'cursor:pointer;border:1px solid #2563eb;color:#2563eb;background:#fff;' +
    'padding:6px 14px;border-radius:8px;font-size:13px;font-weight:600;';
  btn.addEventListener('click', function () {
    const details = Array.from(document.querySelectorAll('details.ans'));
    const anyClosed = details.some(function (d) { return !d.open; });
    details.forEach(function (d) { d.open = anyClosed; });
    btn.textContent = anyClosed ? '收起全部答案' : '展开全部答案';
  });
  const wrap = document.querySelector('main.wrap');
  if (wrap && document.querySelector('details.ans')) {
    // 插到第一个内容块之前
    const firstBlock = wrap.querySelector('.block');
    if (firstBlock) wrap.insertBefore(bar, firstBlock);
  }
})();
