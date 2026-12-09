(function () {
  const STORAGE_KEY = 'learning_hub_reviewed_v1';

  function loadReviewed() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveReviewed(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors in private mode
    }
  }

  const reviewed = loadReviewed();
  const cards = Array.from(document.querySelectorAll('.q-card'));
  const sections = Array.from(document.querySelectorAll('section.topic-section'));
  const searchInput = document.getElementById('q-search');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const toggleProbesBtn = document.getElementById('toggle-probes');
  const toggleAnswersBtn = document.getElementById('toggle-answers');
  const countEl = document.getElementById('visible-count');
  const reviewedEl = document.getElementById('reviewed-count');
  const emptyEl = document.getElementById('empty-state');

  let activeFilter = 'all';
  let probesHidden = false;
  let answersExpanded = false;

  // Initialize checkboxes
  cards.forEach((card) => {
    const id = card.dataset.id;
    const cb = card.querySelector('.q-check input');
    if (!cb || !id) return;
    if (reviewed[id]) {
      cb.checked = true;
      card.classList.add('is-done');
    }
    cb.addEventListener('change', () => {
      if (cb.checked) {
        reviewed[id] = true;
        card.classList.add('is-done');
      } else {
        delete reviewed[id];
        card.classList.remove('is-done');
      }
      saveReviewed(reviewed);
      applyFilters();
    });
  });

  function matchesFilter(card, query) {
    const imp = parseInt(card.dataset.imp || '3', 10);
    const diff = card.dataset.diff || '';
    const isDone = card.classList.contains('is-done');

    if (activeFilter === 'p5' && imp !== 5) return false;
    if (activeFilter === 'p45' && imp < 4) return false;
    if (activeFilter === 'hard' && diff !== 'H') return false;
    if (activeFilter === 'todo' && isDone) return false;

    if (query) {
      const hay = (card.dataset.search || card.textContent || '').toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  }

  function applyFilters() {
    if (!cards.length) return;
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleTotal = 0;
    let doneOnPage = 0;

    cards.forEach((card) => {
      if (card.classList.contains('is-done')) doneOnPage++;
      const show = matchesFilter(card, query);
      card.classList.toggle('hidden', !show);
      if (show) visibleTotal++;
    });

    sections.forEach((sec) => {
      const hasVisible = sec.querySelector('.q-card:not(.hidden)') !== null;
      sec.classList.toggle('hidden', !hasVisible);
    });

    if (countEl) {
      countEl.textContent = `Showing ${visibleTotal} of ${cards.length} questions`;
    }
    if (reviewedEl) {
      reviewedEl.textContent = `Reviewed: ${doneOnPage} / ${cards.length}`;
    }
    if (emptyEl) {
      emptyEl.style.display = visibleTotal === 0 ? 'block' : 'none';
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (toggleProbesBtn) {
    toggleProbesBtn.addEventListener('click', () => {
      probesHidden = !probesHidden;
      document.querySelectorAll('.q-probes').forEach((el) => {
        el.classList.toggle('hidden', probesHidden);
      });
      toggleProbesBtn.textContent = probesHidden ? 'Show follow-up probes' : 'Hide follow-up probes';
      toggleProbesBtn.classList.toggle('active', probesHidden);
    });
  }

  if (toggleAnswersBtn) {
    toggleAnswersBtn.addEventListener('click', () => {
      answersExpanded = !answersExpanded;
      document.querySelectorAll('details.q-answer').forEach((el) => {
        el.open = answersExpanded;
      });
      toggleAnswersBtn.textContent = answersExpanded ? 'Collapse all answers' : 'Expand all answers';
      toggleAnswersBtn.classList.toggle('active', answersExpanded);
    });
  }

  applyFilters();
})();
