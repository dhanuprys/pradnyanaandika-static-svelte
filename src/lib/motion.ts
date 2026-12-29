/**
 * All site motion lives here, built on GSAP.
 *
 * Elements that animate in carry a `data-motion` attribute. The stylesheet hides them until
 * their attachment takes over, so nothing flashes while the page loads. If the script never
 * runs, the stylesheet shows them again after a few seconds.
 */
import { browser } from '$app/environment';
import { gsap } from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import type { Attachment } from 'svelte/attachments';

if (browser) {
	gsap.registerPlugin(DrawSVGPlugin);
	gsap.defaults({ ease: 'power3.out', duration: 0.8 });
}

const prefersStillness = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Hands an element over from the stylesheet to GSAP */
function takeOver(node: Element) {
	node.removeAttribute('data-motion');
}

// --- Scrolling into view ---------------------------------------------------------------

type Play = (delay: number) => void;

const waiting = new Map<Element, Play>();
let observer: IntersectionObserver | undefined;

/** Plays once when the element enters the view. Elements that enter together are staggered. */
function whenVisible(node: Element, play: Play) {
	observer ??= new IntersectionObserver(
		(entries) => {
			entries
				.filter((entry) => entry.isIntersecting)
				.forEach((entry, i) => {
					const start = waiting.get(entry.target);
					forget(entry.target);
					start?.(Math.min(i * 0.08, 0.5));
				});
			// A fast scroll can jump past elements; do not leave gaps above the view
			for (const [node, start] of [...waiting]) {
				if (node.getBoundingClientRect().bottom < 0) {
					forget(node);
					start(0);
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	// Lets the print stylesheet show what has not been scrolled to yet
	node.setAttribute('data-motion-waiting', '');
	waiting.set(node, play);
	observer.observe(node);
	return () => forget(node);
}

function forget(node: Element) {
	node.removeAttribute('data-motion-waiting');
	waiting.delete(node);
	observer?.unobserve(node);
}

/** Fades and lifts an element into place */
export const reveal: Attachment<HTMLElement> = (node) => {
	takeOver(node);
	if (prefersStillness()) return;

	gsap.set(node, { opacity: 0, y: 28 });
	const stop = whenVisible(node, (delay) => {
		gsap.to(node, { opacity: 1, y: 0, delay, clearProps: 'opacity,transform' });
	});
	return () => {
		stop();
		gsap.killTweensOf(node);
	};
};

/** Draws an illustration: lines are traced, then filled shapes appear */
export const draw: Attachment<SVGSVGElement> = (svg) => {
	takeOver(svg);
	// Cart tiles and page openings stay calm
	if (prefersStillness() || svg.closest('dialog, [data-hero]')) return;

	const timeline = gsap.timeline({ paused: true });
	svg
		.querySelectorAll<SVGGeometryElement>('path, circle, ellipse, rect')
		.forEach((shape, i, all) => {
			const style = getComputedStyle(shape);
			const at = (i / all.length) * 0.7;
			const isTraceable = style.stroke !== 'none' && style.strokeDasharray === 'none';
			if (isTraceable) {
				timeline.from(shape, { drawSVG: 0, duration: 1.1, ease: 'power2.inOut' }, at);
				if (style.fill !== 'none') timeline.from(shape, { fillOpacity: 0 }, at + 0.5);
			} else {
				timeline.from(shape, { opacity: 0, duration: 0.6 }, at + 0.3);
			}
		});

	const stop = whenVisible(svg, (delay) => timeline.delay(delay).restart(true));
	return () => {
		stop();
		timeline.kill();
	};
};

/** Grows a rice plant from the ground up. The parts are marked in RicePlant.svelte. */
export const grow: Attachment<SVGSVGElement> = (svg) => {
	takeOver(svg);
	if (prefersStillness()) return;

	const parts = (name: string) => svg.querySelectorAll<SVGElement>(`[data-part='${name}']`);
	const timeline = gsap.timeline({ paused: true });
	const add = (name: string, vars: gsap.TweenVars, at: number) => {
		if (parts(name).length) timeline.from(parts(name), vars, at);
	};

	add('ground', { drawSVG: '50% 50%', ease: 'power2.inOut' }, 0);
	add('seed', { scale: 0, transformOrigin: '50% 50%', duration: 0.5 }, 0.3);
	add('root', { drawSVG: 0, duration: 0.9, stagger: 0.06, ease: 'power2.out' }, 0.4);
	add('stalk', { drawSVG: 0, duration: 1.1, stagger: 0.12, ease: 'power2.inOut' }, 0.5);
	parts('leaf').forEach((leaf, i) => {
		// Every leaf unfolds from the point where it joins the stalk
		timeline.from(leaf, { scale: 0, svgOrigin: leaf.dataset.origin }, 0.8 + i * 0.12);
	});
	add('head', { drawSVG: 0, duration: 0.6, ease: 'power1.inOut' }, 1.4);
	add(
		'grain',
		{ scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: { amount: 0.8 } },
		1.5
	);

	const stop = whenVisible(svg, (delay) => timeline.delay(delay).restart(true));
	return () => {
		stop();
		timeline.kill();
	};
};

// --- Page openings ---------------------------------------------------------------------

/**
 * The top of a page only fades in, as one piece. Mark it with `data-hero` as well, so the
 * illustrations inside it stay still.
 */
export const intro: Attachment<HTMLElement> = (node) => {
	takeOver(node);
	if (prefersStillness()) return;
	const tween = gsap.fromTo(
		node,
		{ opacity: 0 },
		{ opacity: 1, duration: 0.6, ease: 'power1.out', clearProps: 'opacity' }
	);
	return () => tween.kill();
};

// --- Moving between pages --------------------------------------------------------------

const pageParts = new Set<HTMLElement>();

/** Marks what changes from page to page, so it fades while the header stays put */
export const pagePart: Attachment<HTMLElement> = (node) => {
	pageParts.add(node);
	return () => pageParts.delete(node);
};

/** Fades the current page out. Short, because the visitor is waiting. */
export async function leavePage() {
	if (prefersStillness()) return;
	await gsap.to([...pageParts], {
		opacity: 0,
		duration: 0.18,
		ease: 'power1.in',
		overwrite: true
	});
}

export function enterPage() {
	gsap.to([...pageParts], {
		opacity: 1,
		duration: prefersStillness() ? 0 : 0.35,
		ease: 'power1.out',
		overwrite: true,
		clearProps: 'opacity'
	});
}

// --- Menus, cart and questions ---------------------------------------------------------

/** Brings the direct children in one after another */
export const cascade: Attachment<HTMLElement> = (node) => {
	if (prefersStillness()) return;
	const tween = gsap.from(node.children, {
		opacity: 0,
		y: 24,
		duration: 0.5,
		stagger: 0.05,
		clearProps: 'opacity,transform'
	});
	return () => tween.kill();
};

/** A small bounce that points out a changed number */
export function pop(node: Element) {
	if (prefersStillness()) return;
	gsap.fromTo(
		node,
		{ scale: 0.5 },
		{ scale: 1, duration: 0.5, ease: 'back.out(3)', overwrite: true, clearProps: 'transform' }
	);
}

/** Slides a drawer in from the right; `--shade` is the darkness of its backdrop */
export function openDrawer(drawer: HTMLElement) {
	if (prefersStillness()) return;
	gsap.fromTo(
		drawer,
		{ xPercent: 100, '--shade': 0 },
		{ xPercent: 0, '--shade': 0.4, duration: 0.45, overwrite: true, clearProps: 'transform' }
	);
}

export async function closeDrawer(drawer: HTMLElement) {
	if (prefersStillness()) return;
	await gsap.to(drawer, {
		xPercent: 100,
		'--shade': 0,
		duration: 0.25,
		ease: 'power2.in',
		overwrite: true
	});
}

/** Opens and closes a `<details>` smoothly. Its content sits in a `data-panel` element. */
export const accordion: Attachment<HTMLDetailsElement> = (details) => {
	const summary = details.querySelector('summary');
	const panel = details.querySelector<HTMLElement>('[data-panel]');
	if (!summary || !panel) return;

	let isClosing = false;
	const toggle = (event: MouseEvent) => {
		if (prefersStillness()) return;
		event.preventDefault();
		if (details.open && !isClosing) {
			isClosing = true;
			gsap.to(panel, {
				height: 0,
				opacity: 0,
				duration: 0.3,
				ease: 'power2.inOut',
				overwrite: true,
				onComplete: () => {
					details.open = false;
					isClosing = false;
					gsap.set(panel, { clearProps: 'height,opacity' });
				}
			});
			return;
		}
		// Clicking again while it closes picks up from the current height
		const from = isClosing ? panel.offsetHeight : 0;
		isClosing = false;
		details.open = true;
		gsap.fromTo(
			panel,
			{ height: from, opacity: from ? gsap.getProperty(panel, 'opacity') : 0 },
			{
				height: 'auto',
				opacity: 1,
				duration: 0.45,
				overwrite: true,
				clearProps: 'height,opacity'
			}
		);
	};

	summary.addEventListener('click', toggle);
	return () => {
		summary.removeEventListener('click', toggle);
		gsap.killTweensOf(panel);
	};
};
