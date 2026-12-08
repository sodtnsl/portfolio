// Add local media paths or hosted media URLs as the final files become available.
const reels = {
  hero: 'assets/video/hero.mp4',
  about: 'assets/video/profile.mp4',
};

const projects = [
  { id: '01', image: 'Video916', title: 'AI 드라마', description: '북부대공 세계에 빙의했다.' },
  { id: '02', image: 'Video917', title: 'AI 호러 영상', description: '비오는 골목길에서' },
  { id: '03', image: 'Video918', title: '자수 와펜 광고', description: '자수 와펜 활용 방법' },
  { id: '04', image: 'Video919', title: '인스타 릴스영상', description: '나 진짜 억울해!!!' },
  { id: '05', image: 'Video920', title: '코코아 광고', description: '추운 순간, 따뜻함을 꺼낸다.' },
  { id: '06', image: 'Video921', title: '자수 와펜 광고', description: '자수 와펜 활용 방법' },
  { id: '07', image: 'Video922', title: '자수 와펜 광고', description: '자수 와펜 활용 방법' },
  { id: '08', image: 'Video923', title: '인스타 릴스영상', description: '나 진짜 억울해!!!' },
];

function makeText(tag, className, content) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = content;
  return element;
}

function makePoster(project) {
  const image = document.createElement('img');
  image.src = `assets/${project.image}.webp`;
  image.alt = '';
  image.width = 302;
  image.height = 537;
  return image;
}

function renderGrid(grid) {
  for (const project of projects) {
    const link = document.createElement('a');
    link.className = 'card';
    link.href = `project.html?id=${project.id}`;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', `${project.title} — ${project.description} (새 창)`);
    const poster = makePoster(project);
    poster.loading = 'lazy';
    link.append(
      poster,
      makeText('p', 'eyebrow', `SHORT ${project.id}`),
      makeText('h3', 'card-title', project.title),
      makeText('p', 'description', project.description),
    );
    grid.append(link);
  }
}

function renderGuide(guide, plan) {
  guide.style.setProperty('--guide-gap', `${plan.gap / 856 * 100}cqw`);

  for (const [index, panel] of plan.panels.entries()) {
    const frame = document.createElement('div');
    frame.className = 'guide-panel';
    const image = document.createElement('img');
    image.src = `assets/shorts/${panel.file}`;
    image.alt = `${plan.title} 기획 자료 ${index + 1}`;
    image.loading = index === 0 ? 'eager' : 'lazy';
    if (panel.width) {
      frame.classList.add('guide-panel-natural');
      image.width = panel.width;
      image.height = panel.height;
    } else {
      frame.style.aspectRatio = `856 / ${panel.height}`;
      image.style.width = `${panel.widthPercent}%`;
      image.style.height = `${panel.heightPercent}%`;
      image.style.left = `${panel.leftPercent}%`;
      image.style.top = `${panel.topPercent}%`;
      if (panel.cover) image.style.objectFit = 'cover';
    }

    if (panel.backdrop) {
      frame.style.backgroundImage = `url("assets/shorts/${panel.backdrop}")`;
    }
    frame.append(image);

    guide.append(frame);
  }
}

function renderDetail(detail) {
  const id = new URLSearchParams(location.search).get('id');
  const index = projects.findIndex(item => item.id === id);
  if (index === -1) {
    detail.querySelector('.missing').hidden = false;
    return;
  }

  const project = projects[index];
  const plan = shortPlans[index];
  document.title = `${plan.title} | 변지원 포트폴리오`;
  const title = detail.querySelector('h1');
  title.textContent = plan.title;
  title.hidden = false;

  const media = detail.querySelector('.detail-media');
  const poster = makePoster(project);
  poster.alt = `${project.title} 썸네일`;

  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.poster = poster.src;
  video.setAttribute('aria-label', `${project.title} — ${project.description}`);
  video.addEventListener('error', () => {
    video.replaceWith(poster, makeText('p', 'media-note', '영상을 불러올 수 없습니다.'));
  }, { once: true });
  video.src = `assets/video/short${index + 1}.mp4`;
  media.append(video);

  renderGuide(detail.querySelector('.planning-guide'), plan);
  detail.querySelector('.detail-grid').hidden = false;

  for (const [direction, neighbor] of [
    ['previous', projects[index - 1]],
    ['next', projects[index + 1]],
  ]) {
    if (!neighbor) continue;
    const link = detail.querySelector(`[data-project-${direction}]`);
    link.href = `project.html?id=${neighbor.id}`;
    link.hidden = false;
  }
}

const grid = document.querySelector('[data-project-grid]');
if (grid) renderGrid(grid);

const detail = document.querySelector('[data-project-detail]');
if (detail) renderDetail(detail);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
for (const poster of document.querySelectorAll('[data-reel]')) {
  const url = reels[poster.dataset.reel];
  if (!url || reducedMotion.matches) continue;

  const video = document.createElement('video');
  video.src = url;
  video.poster = poster.src;
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('aria-label', poster.alt);
  video.addEventListener('error', () => video.replaceWith(poster), { once: true });
  reducedMotion.addEventListener('change', event => {
    if (event.matches && video.isConnected) video.replaceWith(poster);
  });
  poster.replaceWith(video);
}
