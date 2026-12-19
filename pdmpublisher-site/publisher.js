// Let DocFX own the search index, results and keyboard shortcuts.
const guide = document.querySelector('#guide-search');
if (guide) {
  guide.addEventListener('submit', event => {
    event.preventDefault();
    const query = document.querySelector('#search-query');
    const toggle = document.querySelector('[data-bs-target="#navpanel"]');
    if (toggle.offsetWidth && !query.offsetWidth) toggle.click();
    query.value = guide.querySelector('input').value;
    query.dispatchEvent(new Event('input', {bubbles:true}));
    query.focus();
    window.scrollTo(0,0);
  });
}
const picker = document.querySelector('.bbs-language-switcher select');
if (picker) {
  const compact = matchMedia('(min-width:992px) and (max-width:1259.98px)');
  const labels = [...picker.options].map(option=>option.text);
  function fitLanguage() {
    [...picker.options].forEach((option,i)=>{
      option.text = compact.matches ? option.lang.slice(0,2).toUpperCase() : labels[i];
    });
  }
  compact.addEventListener('change',fitLanguage);
  fitLanguage();
}
// Shared articles appear under both products in the DocFX tree.
// Prefer the section the reader came from, then the first matching section.
const toc = document.querySelector('#toc');
if (toc) {
  const key = 'pdmpublisher.section';
  const sections = () => [...toc.querySelectorAll(':scope > div > ul > li')];
  function remember(item) {
    try { sessionStorage.setItem(key,String(sections().indexOf(item))); } catch {}
  }
  toc.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link && link.getAttribute('href') !== '#') {
      const group = sections().find(section => section.contains(link));
      if (group) remember(group);
    }
  });
  const observer = new MutationObserver(reveal);
  function reveal() {
    const groups = sections();
    const matches = groups.flatMap(group => [...group.querySelectorAll('a[href]')]
      .filter(link => link.getAttribute('href') !== '#' && link.pathname === location.pathname)
      .map(link => ({group,link})));
    if (!matches.length) return;
    observer.disconnect();
    let previous;
    try { previous = groups[Number(sessionStorage.getItem(key))]; } catch {}
    const {group,link} = matches.find(m => m.group === previous) || matches[0];
    remember(group);
    requestAnimationFrame(() => {
      for (const other of groups) {
        if (other !== group && other.classList.contains('expanded')) {
          const toggle = other.querySelector(':scope > .expand-stub');
          if (toggle) toggle.click();
        }
      }
      const pane = toc.querySelector('.overflow-y-auto');
      if (pane) {
        const top = link.getBoundingClientRect().top - pane.getBoundingClientRect().top;
        if (top < 0 || top + link.offsetHeight > pane.clientHeight) pane.scrollTop += top - pane.clientHeight / 3;
      }
    });
    const breadcrumb = document.querySelector('#breadcrumb');
    if (!breadcrumb) return;
    const watcher = new MutationObserver(renderTrail);
    watcher.observe(breadcrumb,{childList:true,subtree:true});
    renderTrail();
    function renderTrail() {
      const trail = breadcrumb.querySelector('ol');
      if (!trail) return;
      watcher.disconnect();
      if (matches.length > 1) {
        const parents = [];
        for (let item = link.parentElement; item && toc.contains(item); item = item.parentElement.closest('li')) {
          const label = item.querySelector(':scope > a');
          if (label) parents.unshift(label);
          if (item === group) break;
        }
        trail.replaceChildren(...parents.map(label => {
          const li = document.createElement('li');
          li.className = 'breadcrumb-item';
          if (label.getAttribute('href') === '#' || label === link) li.textContent = label.textContent;
          else {
            const a = document.createElement('a');
            a.href = label.href;
            a.textContent = label.textContent;
            li.append(a);
          }
          return li;
        }));
      }
      const items = trail.querySelectorAll('li');
      if (items.length >= 2 && items[0].textContent.trim() === items[1].textContent.trim()) items[0].remove();
    }

  }
  observer.observe(toc,{childList:true,subtree:true});
  reveal();
}
