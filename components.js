(() => {
  async function load(id, url) {
    const slot = document.getElementById(id);
    try {
      const response = await fetch(url, {cache: 'no-cache'});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const template = document.createElement('template');
      template.innerHTML = await response.text();
      slot.replaceWith(template.content);
    } catch (error) {
      console.error(`Unable to load ${url}`, error);
      slot.textContent = '';
      const link = document.createElement('a');
      link.href = 'index.html'; link.textContent = 'KL Installation home';
      slot.append(link);
    }
  }
  load('shared-header', 'header.html');
  load('shared-footer', 'footer.html?v=20261130-4');
})();
