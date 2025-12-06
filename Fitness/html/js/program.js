const programs = [
    { id:'hiit', name:'HIIT Fitness', trainer:'Thompson', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'premium', type:'muscle-gain', img:'images/photo1.jpg', badge:'5★' },
    { id:'personal', name:'Personal training', trainer:'Martina', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'premium', type:'strength',img:'images/photo2.jpg', badge:'5★' },
    { id:'corporate', name:'Corporate wellness', trainer:'Catherine', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'standard', type:'general',img:'images/photo3.jpg', badge:'4.9★' },
    { id:'nutrition', name:'Nutrition Program', trainer:'David', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'basic', type:'weight-loss', img:'images/photo4.jpg', badge:'4.8★' },
    { id:'cardio', name:'Cardio program', trainer:'Catherine', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'standard', type:'endurance', img:'images/photo5.jpg', badge:'5★' },
    { id:'healthcare', name:'Healthcare program', trainer:'Andrew', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'standard', type:'general', img:'images/photo6.jpg', badge:'5★' },
    { id:'weightloss', name:'Weight loss program', trainer:'Thompson', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'basic', type:'weight-loss', img:'images/photo7.jpg', badge:'5★' },
    { id:'strength', name:'Strength Training', trainer:'Steve', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'premium', type:'strength', img:'images/photo8.jpg', badge:'4.8★' },
    { id:'yoga', name:'Yoga and meditation', trainer:'Thompson', duration:'6 weeks',
      session:'Daily 1 hour session', price:'Rupees 2500/Month',
      plan:'standard', type:'yoga', img:'images/photo9.jpg', badge:'4.9★' }
  ];

  const grid = document.getElementById('cardsGrid');

  function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist') || '[]');
  }
  function saveWishlist(list) {
    localStorage.setItem('wishlist', JSON.stringify(list));
  }
  function isInWishlist(id) {
    return getWishlist().some(p => p.id === id);
  }
  function toggleWishlist(program) {
    let list = getWishlist();
    if (list.some(p => p.id === program.id)) {
      list = list.filter(p => p.id !== program.id);
    } else {
      list.push(program);
    }
    saveWishlist(list);
  }

  function createCard(program) {
    const card = document.createElement('article');
    card.className = 'program-card';
    card.dataset.type = program.type;
    card.dataset.plan = program.plan;
    card.dataset.duration = '6weeks';

    card.innerHTML = `
      <div class="ribbon">${program.badge}</div>
      <img src="${program.img}" alt="${program.name}">
      <div class="card-body">
        <div class="card-title">${program.name}</div>
        <div class="card-meta">
          <span>${program.duration}</span>
          <span>${program.session}</span>
          <span>Trainer : ${program.trainer}</span>
        </div>
        <div class="price-text">${program.price}</div>
        <div class="card-actions">
          <button class="btn-subscribe">Subscribe</button>
          <div class="heart">${isInWishlist(program.id) ? '♥' : '♡'}</div>
        </div>
      </div>
    `;

    const heart = card.querySelector('.heart');
    if (isInWishlist(program.id)) heart.classList.add('active');

    heart.addEventListener('click', () => {
      heart.classList.toggle('active');
      heart.textContent = heart.classList.contains('active') ? '♥' : '♡';
      toggleWishlist(program);
    });

    const subscribeBtn = card.querySelector('.btn-subscribe');
    subscribeBtn.addEventListener('click', () => {
      localStorage.setItem('selectedProgram', JSON.stringify(program));
      window.location.href = 'subscriptions.html';
    });

    return card;
  }

  function renderCards(list) {
    grid.innerHTML = '';
    list.forEach(p => grid.appendChild(createCard(p)));
  }
  renderCards(programs);

  // Filter apply
  document.getElementById('filterSubmit').addEventListener('click', () => {
    const typeFilters = [...document.querySelectorAll('.filter-input:checked')].map(i => i.dataset.type);
    const planFilters = [...document.querySelectorAll('.filter-plan:checked')].map(i => i.dataset.plan);
    const durFilters  = [...document.querySelectorAll('.filter-duration:checked')].map(i => i.dataset.duration);

    const filtered = programs.filter(p => {
      const typeOk = typeFilters.length ? typeFilters.includes(p.type) : true;
      const planOk = planFilters.length ? planFilters.includes(p.plan) : true;
      const durOk  = durFilters.length ? durFilters.includes('6weeks') : true;
      return typeOk && planOk && durOk;
    });

    renderCards(filtered);
  });

  // Filter panel toggle (button on image bar)
  const filterPanel = document.getElementById('filterPanel');
  const toggleBtn = document.getElementById('toggleFilter');

  toggleBtn.addEventListener('click', () => {
    const visible = filterPanel.classList.toggle('visible');
    toggleBtn.textContent = visible ? 'Close' : 'Open';
  });