(() => {
      const filters = document.querySelector('.filters');
      const buttons = filters.querySelectorAll('button');
      const games = document.querySelectorAll('.game[data-category]');
      const counter = document.getElementById('counter');
      filters.addEventListener('click', event => {
        const button = event.target.closest('button[data-filter]');
        if (!button) return;
        const id = button.dataset.filter;
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        let n = 0;
        games.forEach(game => {
          game.hidden = id !== 'all' && game.dataset.category !== id;
          if (!game.hidden) n++;
        });
        counter.textContent = n + ' ' + (n === 1 ? 'игра' : n < 5 ? 'игры' : 'игр');
        if (filters.scrollWidth > filters.clientWidth) {
          filters.scrollLeft = button.offsetLeft - (filters.clientWidth - button.offsetWidth) / 2;
        }
      });
      filters.hidden = false;
    })();
