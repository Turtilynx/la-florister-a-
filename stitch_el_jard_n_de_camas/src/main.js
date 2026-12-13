(() => {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.hasAttribute('hidden');
      mobileMenu.toggleAttribute('hidden', !isHidden);
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const filterButtons = document.querySelectorAll('.catalog-filter');
  const catalogCards = document.querySelectorAll('.catalog-card');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.getAttribute('data-filter');
      filterButtons.forEach((item) => {
        item.setAttribute('aria-pressed', 'false');
        item.className = 'catalog-filter rounded-full border border-outline-variant bg-blanco-calido text-on-surface px-4 py-2 font-label text-label-lg transition-colors duration-state-change hover:bg-beige';
      });
      button.setAttribute('aria-pressed', 'true');
      button.className = 'catalog-filter rounded-full bg-verde-bosque text-on-verde-bosque px-4 py-2 font-label text-label-lg transition-colors duration-state-change';

      catalogCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        card.toggleAttribute('hidden', selected !== 'todos' && category !== selected);
      });
    });
  });

  const aiTabs = document.querySelectorAll('.ai-tab');
  aiTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      aiTabs.forEach((item) => {
        item.setAttribute('aria-selected', 'false');
        item.setAttribute('tabindex', '-1');
        item.className = 'ai-tab inline-flex items-center gap-2 rounded-full text-on-surface-variant px-5 py-2.5 transition-colors duration-state-change hover:text-verde-bosque';
        document.getElementById(item.getAttribute('aria-controls'))?.setAttribute('hidden', '');
      });
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
      tab.className = 'ai-tab inline-flex items-center gap-2 rounded-full bg-blanco-calido text-verde-bosque px-5 py-2.5 shadow-sm transition-colors duration-state-change';
      document.getElementById(tab.getAttribute('aria-controls'))?.removeAttribute('hidden');
    });
  });

  const chatForm = document.getElementById('ai-chat-form');
  const chatInput = document.getElementById('ai-chat-input');
  const chatBox = document.getElementById('ai-chat-messages');

  function appendChatMessage(text, fromUser) {
    if (!chatBox) return;
    const wrapper = document.createElement('div');
    wrapper.className = fromUser ? 'flex justify-end' : 'flex items-start gap-3 max-w-lg';

    if (fromUser) {
      wrapper.innerHTML = '<div class="rounded-lg bg-verde-bosque text-on-verde-bosque px-4 py-3 max-w-md"><p class="font-body text-body-md"></p></div>';
    } else {
      wrapper.innerHTML = '<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container"><span class="material-symbols-outlined text-body-md" aria-hidden="true">local_florist</span></span><div class="rounded-lg bg-beige text-on-beige px-4 py-3"><p class="font-body text-body-md"></p></div>';
    }

    wrapper.querySelector('p').textContent = text;
    chatBox.appendChild(wrapper);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function getAssistantReply(query) {
    const normalizedQuery = query.toLowerCase();
    if (normalizedQuery.includes('novia') || normalizedQuery.includes('boda')) {
      return 'Para novias te recomendamos el Ramo Nupcial Jardín de Seda con rosas marfil y eucalipto. Podemos concertar una cita previa en Camas o hablar por WhatsApp al 695 636 349.';
    }
    if (normalizedQuery.includes('temporada') || normalizedQuery.includes('tendencia')) {
      return 'Esta temporada destacan los ranúnculos, las rosas de jardín crema y el olivo andaluz. Aportan frescura natural y gran durabilidad.';
    }
    if (normalizedQuery.includes('vendid') || normalizedQuery.includes('popular')) {
      return 'Nuestras composiciones más solicitadas son el Ramo Brisa de Camas y el Centro Cerámica & Peonías, ambos personalizables según tu presupuesto.';
    }
    return '¡Perfecto! Para esa ocasión te sugerimos nuestro Ramo Brisa de Camas o un Centro Cerámica adaptado a tu presupuesto. Si lo deseas, consúltanos por WhatsApp para prepararlo hoy mismo.';
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = chatInput.value.trim();
      if (!value) return;
      appendChatMessage(value, true);
      chatInput.value = '';
      window.setTimeout(() => appendChatMessage(getAssistantReply(value), false), 250);
    });
  }

  document.querySelectorAll('.ai-quick-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const prompt = button.getAttribute('data-prompt') || '';
      appendChatMessage(prompt, true);
      window.setTimeout(() => appendChatMessage(getAssistantReply(prompt), false), 250);
    });
  });

  const arSelectButtons = document.querySelectorAll('.ar-select-btn');
  const arPreviewImg = document.getElementById('ar-preview-img');
  const arActiveTitle = document.getElementById('ar-active-title');
  const arRotateRange = document.getElementById('ar-rotate-range');
  const arAngleLabel = document.getElementById('ar-angle-label');
  const arStageCard = document.getElementById('ar-stage-card');
  const arRoomToggle = document.getElementById('ar-room-toggle');
  const arRoomBg = document.getElementById('ar-room-bg');
  const arLaunchBtn = document.getElementById('ar-launch-btn');

  arSelectButtons.forEach((button) => {
    button.addEventListener('click', () => {
      arSelectButtons.forEach((item) => {
        item.className = 'ar-select-btn rounded-lg bg-blanco-calido border border-outline-variant p-4 text-left flex items-center gap-4 hover:bg-beige transition-colors duration-state-change';
      });
      button.className = 'ar-select-btn rounded-lg bg-blanco-calido border-2 border-verde-bosque p-4 text-left flex items-center gap-4 transition-colors duration-state-change';
      const name = button.getAttribute('data-ar-name');
      const image = button.querySelector('img')?.src;
      if (arPreviewImg && image) arPreviewImg.src = image;
      if (arActiveTitle && name) arActiveTitle.textContent = `Visor 3D · ${name}`;
    });
  });

  if (arRotateRange && arStageCard && arAngleLabel) {
    arRotateRange.addEventListener('input', () => {
      const degrees = arRotateRange.value;
      arAngleLabel.textContent = `${degrees}°`;
      arStageCard.style.transform = `perspective(900px) rotateY(${degrees}deg)`;
    });
  }

  if (arRoomToggle && arRoomBg) {
    arRoomToggle.addEventListener('click', () => {
      const isHidden = arRoomBg.hasAttribute('hidden');
      arRoomBg.toggleAttribute('hidden', !isHidden);
      arRoomToggle.textContent = isHidden ? 'Volver a fondo estudio' : 'Cambiar a vista en salón';
    });
  }

  if (arLaunchBtn && arRotateRange && arStageCard && arAngleLabel) {
    arLaunchBtn.addEventListener('click', () => {
      arRotateRange.value = '24';
      arAngleLabel.textContent = '24°';
      arStageCard.style.transform = 'perspective(900px) rotateY(24deg) scale(1.04)';
    });
  }

  const modal = document.getElementById('info-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalWa = document.getElementById('modal-wa-link');
  const closeModalButtons = [document.getElementById('modal-close-btn'), document.getElementById('modal-cancel-btn')];

  function openModal(eyebrow, title, body, waText) {
    if (!modal) return;
    if (modalEyebrow) modalEyebrow.textContent = eyebrow;
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.textContent = body;
    if (modalWa) modalWa.href = `https://wa.me/34695636349?text=${encodeURIComponent(waText)}`;
    modal.removeAttribute('hidden');
  }

  closeModalButtons.forEach((button) => {
    if (button && modal) button.addEventListener('click', () => modal.setAttribute('hidden', ''));
  });

  document.querySelectorAll('.detail-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.getAttribute('data-product') || 'Composición floral';
      const category = button.getAttribute('data-category-label') || 'Catálogo';
      const description = button.getAttribute('data-desc') || '';
      openModal(`${category} · Demo editable`, name, description, `Hola, quisiera más información sobre: ${name}`);
    });
  });

  const reviewBtn = document.getElementById('open-review-btn');
  if (reviewBtn) {
    reviewBtn.addEventListener('click', () => {
      openModal(
        'Reseñas · NFC & Web',
        'Déjanos tu opinión',
        'Gracias por valorar nuestro trabajo en El Jardín de Camas. Puedes enviarnos tu reseña directamente tras visitar la tienda mediante NFC o escribiéndonos por WhatsApp.',
        'Hola, me gustaría dejar una opinión sobre mi experiencia en El Jardín de Camas'
      );
    });
  }

  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      contactFeedback.removeAttribute('hidden');
      contactForm.reset();
    });
  }
})();
