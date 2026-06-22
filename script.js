const revealElements = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.site-nav a');
const sections = [...navLinks]
	.map((link) => document.querySelector(link.getAttribute('href')))
	.filter(Boolean);

const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		});
	},
	{ threshold: 0.18 }
);

revealElements.forEach((element) => observer.observe(element));

const activeObserver = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;

			navLinks.forEach((link) => {
				const isActive = link.getAttribute('href') === `#${entry.target.id}`;
				link.classList.toggle('is-active', isActive);
			});
		});
	},
	{ rootMargin: '-45% 0px -45% 0px', threshold: 0.01 }
);

sections.forEach((section) => activeObserver.observe(section));

navLinks.forEach((link) => {
	link.addEventListener('click', (event) => {
		const target = document.querySelector(link.getAttribute('href'));
		if (!target) return;

		event.preventDefault();
		target.scrollIntoView({ behavior: 'smooth', block: 'start' });
	});
});
