
const GITHUB_USER = 'ricardo-rsz';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=updated`;

// Información personalizada de los proyectos.
const projectDetails = {
	MalagaCuenta: {
		title: 'MalagaCuenta',
		category: 'Datos',
		type: 'Datos y análisis',
		description: 'Aplicación de escritorio para consultar, analizar y visualizar datos públicos del Ayuntamiento de Málaga a través de CKAN.',
		tags: ['Python', 'Pandas', 'CKAN'],
		visual: 'malaga',
		featured: true,
		order: 0
	},

	Proyecto_AEGIS: {
		title: 'Proyecto AEGIS',
		category: 'Sistemas',
		type: 'Proyecto técnico',
		description: 'Documentación de una propuesta de habitación inteligente: componentes, plano del dormitorio y software utilizado.',
		tags: ['Diseño', 'Domótica', 'Documentación'],
		visual: 'aegis',
		order: 1
	},

	BlaBlaTuring2627: {
		title: 'BlaBlaTuring2627',
		category: 'Desarrollo',
		type: 'Desarrollo web',
		description: 'Proyecto académico colaborativo de gestión de aparcamiento, organizado en módulos como reservas, incidencias, vehículos y usuarios.',
		tags: ['Python', 'Django', 'Git'],
		visual: 'parking',
		forkLabel: 'FORK · EQUIPO',
		order: 2
	},

	'Python-ASIR': {
		title: 'Python-ASIR',
		category: 'Desarrollo',
		type: 'Aprendizaje y código',
		description: 'Apuntes, ejercicios y prácticas de Python, con ejemplos de análisis de datos y pequeños proyectos con Pygame.',
		tags: ['Python', 'NumPy', 'Pandas'],
		visual: 'python',
		order: 3
	},

	SpaceInvasorGame: {
		title: 'SpaceInvasorGame',
		category: 'Desarrollo',
		type: 'Desarrollo de juegos',
		description: 'Proyecto de videojuego inspirado en Space Invaders, con distintas versiones del juego organizadas en el repositorio.',
		tags: ['Python', 'Game development'],
		visual: 'space',
		order: 4
	}
};

// Diseños visuales de las tarjetas.
const visualMarkup = {
	malaga: '<span class="visual-kicker">DATA / PYTHON</span><div class="chart-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="visual-caption">MÁLAGA <span>· OPEN DATA</span></div><span class="visual-orbit"></span>',

	aegis: '<span class="visual-kicker">PROJECT / DESIGN</span><div class="aegis-room"><span class="room-label">AEGIS</span><i class="room-wall"></i><i class="room-bed"></i><i class="room-window"></i><i class="room-sensor"></i></div><div class="visual-caption">HABITACIÓN <span>INTELIGENTE</span></div>',

	parking: '<span class="visual-kicker">WEB APP / TEAM</span><div class="parking-scene"><div class="parking-sign">P</div><div class="parking-slots"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="parking-car"></div></div><div class="visual-caption">PARKING <span>MANAGEMENT</span></div>',

	python: '<span class="visual-kicker">LEARNING / PYTHON</span><div class="code-window"><div><i></i><i></i><i></i></div><p><b>for</b> ejercicio <b>in</b> ASIR:</p><p class="code-indent">practicar(ejercicio)</p><p><b>print</b>(<em>"progreso"</em>)</p></div><div class="visual-caption">PYTHON <span>NOTEBOOK</span></div>',

	space: '<span class="visual-kicker">GAME DEV / PYTHON</span><div class="space-scene"><span class="star star-a">✦</span><span class="star star-b">·</span><span class="star star-c">✧</span><div class="invader">▥</div><div class="player-ship">▲</div><i class="laser"></i></div><div class="visual-caption">SPACE <span>INVADERS</span></div>',

	generic: '<span class="visual-kicker">GITHUB / PROJECT</span><div class="docker-mark"><strong>CODE</strong></div><div class="visual-caption">OPEN SOURCE <span>· REPOSITORY</span></div>'
};

// Elementos HTML.
const grid = document.querySelector('#project-grid');
const searchInput = document.querySelector('#project-search');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const emptyState = document.querySelector('#empty-state');
const repoCount = document.querySelector('#repo-count');
const allCount = document.querySelector('#all-count');
const repoStatus = document.querySelector('#repo-status');

let activeFilter = 'Todos';
let allProjects = [];

// Evita introducir HTML procedente de GitHub sin escapar.
function escapeHtml(value = '') {
	return String(value).replace(/[&<>"']/g, char => ({
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;'
	})[char]);
}

// Formatea la fecha de actualización.
function formatUpdated(dateString) {
	if (!dateString) return '';

	const date = new Date(dateString);

	if (Number.isNaN(date.getTime())) return '';

	return new Intl.DateTimeFormat('es-ES', {
		month: 'short',
		year: 'numeric'
	}).format(date);
}

// Construye una tarjeta de proyecto.
function createCard(repo, index) {
	const details = projectDetails[repo.name] || {};

	const title = details.title ||
		repo.name.replaceAll('-', ' ').replaceAll('_', ' ');

	const category = details.category || 'Desarrollo';
	const type = details.type || 'Repositorio';

	const description = details.description ||
		repo.description ||
		'Repositorio público con código y documentación del proyecto.';

	const tags = details.tags ||
		(repo.language ? [repo.language] : ['GitHub']);

	const visual = details.visual || 'generic';

	const label = details.forkLabel ||
		(repo.fork ? 'FORK' : (repo.language || 'GITHUB').toUpperCase());

	const meta = [
		repo.language,
		repo.stargazers_count ? `★ ${repo.stargazers_count}` : '',
		formatUpdated(repo.updated_at)
	].filter(Boolean).join(' · ');

	const featured = details.featured
		? '<span class="featured-label">DESTACADO</span>'
		: `<span class="repo-language">${escapeHtml(label)}</span>`;

	const card = document.createElement('a');

	card.className = `project-card${details.featured ? ' featured-card' : ''}`;

	card.href = repo.html_url ||
		`https://github.com/${GITHUB_USER}/${encodeURIComponent(repo.name)}`;

	card.target = '_blank';
	card.rel = 'noopener noreferrer';

	card.dataset.category = category;

	card.dataset.name =
		`${title} ${repo.name} ${description} ${tags.join(' ')}`.toLowerCase();

	card.style.animationDelay = `${Math.min(index, 8) * 45}ms`;

	card.innerHTML = `
		<div class="card-visual visual-${escapeHtml(visual)}">
			${visualMarkup[visual] || visualMarkup.generic}
		</div>

		<div class="card-content">
			<div class="card-meta">
				<span class="project-type">${escapeHtml(type)}</span>
				${featured}
			</div>

			<h3>${escapeHtml(title)}</h3>

			<p>${escapeHtml(description)}</p>

			<div class="tag-list">
				${tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}
			</div>

			<div class="card-bottom">
				<span>
					Ver repositorio
					${meta ? `<small class="repo-extra">${escapeHtml(meta)}</small>` : ''}
				</span>
				<span class="card-arrow" aria-hidden="true">↗</span>
			</div>
		</div>
	`;

	return card;
}

// Aplica búsqueda y filtros.
function applyFilters() {
	const query = searchInput.value.trim().toLocaleLowerCase('es');

	let visible = 0;

	[...grid.children].forEach(card => {
		const matchesCategory =
			activeFilter === 'Todos' ||
			card.dataset.category === activeFilter;

		const matchesSearch =
			!query || card.dataset.name.includes(query);

		const show = matchesCategory && matchesSearch;

		card.hidden = !show;

		if (show) visible++;
	});

	emptyState.hidden = visible !== 0;
}

// Actualiza la cuadrícula de proyectos.
function updateProjectGrid(repositories, isLive) {
	const byName = new Map(
		repositories.map(repo => [repo.name.toLowerCase(), repo])
	);

	const curatedNames = Object.keys(projectDetails);

	const curated = curatedNames
		.map(name => byName.get(name.toLowerCase()) || fallbackRepository(name))
		.filter(Boolean);

	const extras = repositories
		.filter(repo => !curatedNames.some(
			name => name.toLowerCase() === repo.name.toLowerCase()
		))
		.filter(repo => !repo.private)
		.filter(repo => repo.name.toLowerCase() !== 'python-docker')
		.sort((a, b) =>
			new Date(b.updated_at || 0) - new Date(a.updated_at || 0)
		);

	allProjects = [...curated, ...extras];

	grid.replaceChildren(...allProjects.map(createCard));

	allCount.textContent = String(allProjects.length).padStart(2, '0');

	repoCount.textContent =
		`${allProjects.length} ${allProjects.length === 1 ? 'repositorio' : 'repositorios'}`;

	repoStatus.innerHTML = `
		<span class="status-dot"></span>
		${isLive ? 'Sincronizado con GitHub' : 'Mostrando proyectos guardados'}
		·
		<span id="repo-count">
			${allProjects.length} ${allProjects.length === 1 ? 'repositorio' : 'repositorios'}
		</span>
	`;

	applyFilters();
}

// Datos de respaldo por si GitHub no responde.
function fallbackRepository(name) {
	const urlName = encodeURIComponent(name);

	return {
		name,
		html_url: `https://github.com/${GITHUB_USER}/${urlName}`,
		private: false,
		fork: name === 'BlaBlaTuring2627',

		language:
			name === 'MalagaCuenta' ||
			name === 'Python-ASIR' ||
			name === 'BlaBlaTuring2627' ||
			name === 'SpaceInvasorGame'
				? 'Python'
				: '',

		stargazers_count: 0,
		updated_at: ''
	};
}

// Eventos de los filtros.
filterButtons.forEach(button => {
	button.addEventListener('click', () => {
		activeFilter = button.dataset.filter;

		filterButtons.forEach(item => {
			const selected = item === button;

			item.classList.toggle('is-active', selected);
			item.setAttribute('aria-pressed', String(selected));
		});

		applyFilters();
	});
});

// Evento de búsqueda.
searchInput.addEventListener('input', applyFilters);

// Consulta los repositorios públicos de GitHub.
async function loadGitHubProjects() {
	const savedProjects = Object.keys(projectDetails)
		.map(fallbackRepository);

	// Primero muestra los proyectos guardados.
	updateProjectGrid(savedProjects, false);

	try {
		const response = await fetch(API_URL, {
			headers: {
				Accept: 'application/vnd.github+json'
			}
		});

		if (!response.ok) {
			throw new Error(`GitHub respondió ${response.status}`);
		}

		const repositories = await response.json();

		if (!Array.isArray(repositories)) {
			throw new Error('Respuesta inesperada de GitHub');
		}

		// Actualiza la web con los repositorios actuales.
		updateProjectGrid(
			repositories.filter(repo => !repo.private),
			true
		);

	} catch (error) {
		// La web sigue funcionando con los proyectos guardados.
		console.info(
			'No se pudo actualizar la lista de repositorios:',
			error.message
		);
	}
}

// Menú para dispositivos móviles.
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
	const open = mainNav.classList.toggle('is-open');

	menuToggle.setAttribute('aria-expanded', String(open));

	menuToggle.setAttribute(
		'aria-label',
		open ? 'Cerrar menú' : 'Abrir menú'
	);
});

mainNav.querySelectorAll('a').forEach(link => {
	link.addEventListener('click', () => {
		mainNav.classList.remove('is-open');

		menuToggle.setAttribute('aria-expanded', 'false');
		menuToggle.setAttribute('aria-label', 'Abrir menú');
	});
});

// Año automático en el footer.
document.querySelector('#year').textContent =
	new Date().getFullYear();

// Inicia la carga de proyectos.
loadGitHubProjects();
