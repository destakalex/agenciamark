const examples = {
  post: {
    channel: 'INSTAGRAM / FACEBOOK',
    title: 'Sexta é dia de pizza.',
    text: 'Uma mesa para dois e pizza acabada de sair do forno. Nesta sexta-feira temos um menu especial para duas pessoas. Envia-nos uma mensagem para saber o que está incluído e reservar.',
  },
  story: {
    channel: 'INSTAGRAM STORIES',
    title: 'Já tens planos para sexta?',
    text: 'Ecrã 1: pizza a sair do forno. Ecrã 2: “Sexta-feira · Menu para duas pessoas”. Ecrã 3: “Envia mensagem para conhecer o menu e reservar”.',
  },
  message: {
    channel: 'WHATSAPP',
    title: 'Uma mensagem para partilhar.',
    text: 'Olá! Nesta sexta-feira temos um menu de pizza para duas pessoas. Queres saber o que inclui ou fazer uma reserva? Responde a esta mensagem.',
  },
};
const buttons = document.querySelectorAll('[data-format]');
for (const button of buttons) {
  button.addEventListener('click', () => {
    const example = examples[button.dataset.format];
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    document.querySelector('#format-label').textContent = example.channel;
    document.querySelector('#format-title').textContent = example.title;
    document.querySelector('#format-body').textContent = example.text;
  });
}
const form = document.querySelector('#brief');
const output = document.querySelector('#brief-text');
const status = document.querySelector('#copy-status');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const business = data.get('business').trim();
  const offer = data.get('offer').trim();
  if (!business || !offer) {
    status.textContent = 'Preenche os dois campos para preparar o pedido.';
    document.querySelector('#brief-result').hidden = false;
    output.value = '';
    return;
  }
  output.value = `Olá, Destak! Gostava de ver um exemplo para a minha empresa.\nEmpresa ou atividade: ${business}\nQuero promover: ${offer}`;
  status.textContent = '';
  document.querySelector('#brief-result').hidden = false;
  output.focus();
});
document.querySelector('#copy').addEventListener('click', async () => {
  if (!output.value) return;
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = 'Pedido copiado.';
  } catch {
    output.select();
    status.textContent = 'Texto selecionado. Usa a opção Copiar do teu dispositivo.';
  }
});

const campaigns = [
  {
    image: 'pizza.jpg',
    alt: 'Pizza acabada de sair do forno a lenha',
    position: '58% center',
    title: 'Sexta é dia',
    accent: 'de pizza.',
    business: 'Pizzarias e take-away',
    purpose: 'Divulgar o menu de sexta-feira',
  },
  {
    image: 'restaurante.webp',
    alt: 'Prato servido numa mesa de restaurante',
    position: '50% 45%',
    title: 'O almoço',
    accent: 'está servido.',
    business: 'Restaurantes e cafés',
    purpose: 'Divulgar o prato do dia',
  },
  {
    image: 'pastelaria.webp',
    alt: 'Pessoa a decorar um bolo com frutos',
    position: '50% 45%',
    title: 'Encomenda',
    accent: 'o teu bolo.',
    business: 'Pastelarias e confeitarias',
    purpose: 'Promover bolos por encomenda',
  },
  {
    image: 'cabeleireiro.webp',
    alt: 'Cabeleireira a cortar o cabelo de uma cliente',
    position: '50% 42%',
    title: 'Há vagas',
    accent: 'esta sexta.',
    business: 'Cabeleireiros e estética',
    purpose: 'Preencher horários disponíveis',
  },
  {
    image: 'tosquia.webp',
    alt: 'Cão a ser tosquiado por um profissional',
    position: '50% 42%',
    title: 'Marca o banho',
    accent: 'e a tosquia.',
    business: 'Lojas de animais e tosquia',
    purpose: 'Incentivar marcações',
  },
  {
    image: 'imobiliaria.webp',
    alt: 'Sala de estar de um apartamento',
    position: '50% center',
    title: 'Vem conhecer',
    accent: 'este imóvel.',
    business: 'Consultores imobiliários',
    purpose: 'Promover imóveis e agendar visitas',
  },
];

const carousel = document.querySelector('#campaign-carousel');
const photo = document.querySelector('#campaign-photo');
const campaignImage = document.querySelector('#campaign-image');
const campaignTitle = document.querySelector('#campaign-title');
const campaignAccent = document.querySelector('#campaign-accent');
const campaignBusiness = document.querySelector('#campaign-business');
const campaignPurpose = document.querySelector('#campaign-purpose');
const campaignStatus = document.querySelector('#campaign-status');
const campaignToggle = document.querySelector('#campaign-toggle');
const campaignDots = Array.from(document.querySelectorAll('[data-campaign]'));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentCampaign = 0;
let autoplay = !reducedMotion.matches;
let carouselVisible = false;
let photoHovered = false;
let campaignTimer;
let touchStart;

function scheduleCampaign() {
  window.clearTimeout(campaignTimer);
  if (autoplay && carouselVisible && !photoHovered && !document.hidden) {
    campaignTimer = window.setTimeout(() => showCampaign(currentCampaign + 1), 1500);
  }
}

function setAutoplay(playing) {
  autoplay = playing;
  campaignToggle.textContent = playing ? 'Pausar' : 'Reproduzir';
  campaignToggle.setAttribute('aria-label', playing ? 'Pausar rotação automática' : 'Reproduzir rotação automática');
  scheduleCampaign();
}

function showCampaign(index, manual = false) {
  currentCampaign = (index + campaigns.length) % campaigns.length;
  const campaign = campaigns[currentCampaign];
  campaignImage.src = 'assets/' + campaign.image;
  campaignImage.alt = campaign.alt;
  campaignImage.style.objectPosition = campaign.position;
  campaignTitle.textContent = campaign.title;
  campaignAccent.textContent = campaign.accent;
  campaignBusiness.textContent = campaign.business;
  campaignPurpose.textContent = campaign.purpose;
  campaignDots.forEach((dot, dotIndex) => {
    if (dotIndex === currentCampaign) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
  const upcoming = new Image();
  upcoming.src = 'assets/' + campaigns[(currentCampaign + 1) % campaigns.length].image;
  if (manual) {
    campaignStatus.textContent = campaign.business + '. ' + campaign.title + ' ' + campaign.accent;
    setAutoplay(false);
  } else scheduleCampaign();
}

campaignDots.forEach(dot => {
  dot.addEventListener('click', () => showCampaign(Number(dot.dataset.campaign), true));
});
campaignToggle.addEventListener('click', () => setAutoplay(!autoplay));
carousel.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showCampaign(currentCampaign + (event.key === 'ArrowRight' ? 1 : -1), true);
  if (campaignDots.includes(event.target)) campaignDots[currentCampaign].focus();
});
photo.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') {
    photoHovered = true;
    scheduleCampaign();
  }
});
photo.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') {
    photoHovered = false;
    scheduleCampaign();
  }
});
photo.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch' && event.isPrimary) {
    touchStart = { x: event.clientX, y: event.clientY };
  }
});
photo.addEventListener('pointerup', event => {
  if (!touchStart || event.pointerType !== 'touch' || !event.isPrimary) return;
  const deltaX = event.clientX - touchStart.x;
  const deltaY = event.clientY - touchStart.y;
  touchStart = undefined;
  if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
    showCampaign(currentCampaign + (deltaX < 0 ? 1 : -1), true);
  }
});
photo.addEventListener('pointercancel', () => { touchStart = undefined; });
document.addEventListener('visibilitychange', scheduleCampaign);
reducedMotion.addEventListener('change', event => {
  if (event.matches) setAutoplay(false);
});
new IntersectionObserver(entries => {
  carouselVisible = entries[0].isIntersecting;
  scheduleCampaign();
}, { threshold: 0.35 }).observe(photo);
document.querySelector('#campaign-controls').hidden = false;
setAutoplay(autoplay);
const nextCampaignImage = new Image();
nextCampaignImage.src = 'assets/' + campaigns[1].image;
