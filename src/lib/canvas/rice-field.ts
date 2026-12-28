/**
 * An interactive rice field.
 *
 * Every seed is a learner. Moving across the field tends the seeds nearby, but
 * each one grows at its own rate, to its own height, and keeps what it gained.
 * As a stalk fills with grain it bows: "makin berisi, makin merunduk".
 *
 * Nothing moves without a cause: the loop stops as soon as the field settles.
 */

interface Plant {
	x: number;
	y: number;
	row: number;
	/** Position within the row, 0..1, used to keep growth across resizes */
	u: number;
	height: number;
	lean: number;
	side: 1 | -1;
	rate: number;
	growth: number;
	target: number;
	/** Seconds until a scheduled wave reaches this plant */
	delay: number;
	bend: number;
	velocity: number;
}

export interface RiceField {
	growAll(): void;
	replant(): void;
	destroy(): void;
}

const ROWS = 17;
const SEED_COLOR = '#a9b1bd';
const FAR_COLOR = [168, 187, 250];
const NEAR_COLOR = [18, 64, 224];

/** Small deterministic generator, so the field looks the same on every visit */
function createRandom(seed: number) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function smoothstep(from: number, to: number, value: number) {
	const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
	return t * t * (3 - 2 * t);
}

export function createRiceField(
	canvas: HTMLCanvasElement,
	options: { reducedMotion: boolean; onFullChange: (isFull: boolean) => void }
): RiceField {
	const context = canvas.getContext('2d');
	if (!context) return { growAll() {}, replant() {}, destroy() {} };
	const ctx = context;

	const rowColors = Array.from({ length: ROWS }, (_, row) => {
		const depth = row / (ROWS - 1);
		return `rgb(${FAR_COLOR.map((far, i) => Math.round(far + (NEAR_COLOR[i] - far) * depth)).join(' ')})`;
	});

	let plants: Plant[] = [];
	let width = 0;
	let height = 0;
	let frame = 0;
	let lastTime = 0;
	let lastPointer: { x: number; y: number } | null = null;
	let isFull = false;

	function layout() {
		const bounds = canvas.getBoundingClientRect();
		if (!bounds.width || !bounds.height) return;
		if (Math.abs(bounds.width - width) < 1 && Math.abs(bounds.height - height) < 1) return;

		const previous = Array.from({ length: ROWS }, (_, row) => plants.filter((p) => p.row === row));
		width = bounds.width;
		height = bounds.height;
		const ratio = Math.min(window.devicePixelRatio || 1, 2);
		canvas.width = Math.round(width * ratio);
		canvas.height = Math.round(height * ratio);
		ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
		ctx.lineCap = 'round';

		const random = createRandom(7);
		const scale = Math.min(1, Math.max(0.72, width / 1200));
		plants = [];
		for (let row = 0; row < ROWS; row++) {
			const depth = row / (ROWS - 1);
			const spacing = (8 + depth * 15) * scale;
			const count = Math.ceil(width / spacing) + 1;
			// Rows follow the hillside in groups of four, like terraces
			const terrace = Math.floor(row / 4);
			const base = height * (0.2 + 0.76 * Math.pow(depth, 1.35));
			for (let i = 0; i < count; i++) {
				const x = (i + (random() - 0.5) * 0.7) * spacing;
				const u = i / count;
				const contour =
					Math.sin((x / width) * Math.PI * 1.7 + terrace * 0.9) *
					height *
					0.045 *
					(1 - depth * 0.6);
				const kept = previous[row].length
					? previous[row][Math.min(previous[row].length - 1, Math.floor(u * previous[row].length))]
					: undefined;
				plants.push({
					x,
					y: base + contour + (random() - 0.5) * 3,
					row,
					u,
					height: (16 + depth * 66) * scale * (0.72 + random() * 0.5),
					lean: (random() - 0.5) * 0.22,
					side: random() < 0.78 ? 1 : -1,
					rate: 0.7 + random() * 2.1,
					growth: kept?.growth ?? 0,
					target: kept?.target ?? 0,
					delay: kept?.delay ?? 0,
					bend: 0,
					velocity: 0
				});
			}
		}
		draw();
	}

	function draw() {
		ctx.clearRect(0, 0, width, height);

		// Far rows first, so nearer plants overlap them
		for (const plant of plants) {
			const depth = plant.row / (ROWS - 1);
			const { growth } = plant;

			if (growth < 0.02) {
				ctx.fillStyle = SEED_COLOR;
				ctx.beginPath();
				ctx.arc(plant.x, plant.y, 0.8 + depth * 1.1, 0, Math.PI * 2);
				ctx.fill();
				continue;
			}

			const ripeness = smoothstep(0.5, 1, growth);
			const { side } = plant;
			const stalk = plant.height * growth;
			const angle = plant.lean + plant.bend + side * ripeness * 0.12;
			const neckX = plant.x + Math.sin(angle) * stalk;
			const neckY = plant.y - Math.cos(angle) * stalk;
			const line = 0.6 + depth * 0.7;

			// Stalk and two leaves
			ctx.strokeStyle = rowColors[plant.row];
			ctx.lineWidth = line;
			ctx.beginPath();
			ctx.moveTo(plant.x, plant.y);
			ctx.quadraticCurveTo(
				plant.x + Math.sin(angle * 0.3) * stalk * 0.6,
				plant.y - stalk * 0.6,
				neckX,
				neckY
			);
			for (const [direction, size] of [
				[-side, 0.62],
				[side, 0.42]
			]) {
				const leaf = stalk * size;
				const sway = plant.bend * leaf;
				ctx.moveTo(plant.x, plant.y);
				ctx.quadraticCurveTo(
					plant.x + direction * leaf * 0.12 + sway * 0.5,
					plant.y - leaf * 0.85,
					plant.x + direction * leaf * 0.5 + sway,
					plant.y - leaf * 0.95
				);
			}

			// The head swings from upright to hanging as the grain fills
			const head = stalk * 0.5 * ripeness;
			const droop = 0.5 + ripeness * 1.9 + side * plant.bend;
			const tipX = neckX + side * Math.sin(droop) * head;
			const tipY = neckY - Math.cos(droop) * head;
			const controlX = neckX + side * head * 0.42;
			const controlY = neckY - head * 0.34;
			if (head > 1) {
				ctx.moveTo(neckX, neckY);
				ctx.quadraticCurveTo(controlX, controlY, tipX, tipY);
			}
			ctx.stroke();

			if (head > 3) {
				// Zero-length dashes with round caps draw a row of separate grains
				const grain = line * (1.2 + ripeness * 1.1);
				ctx.lineWidth = grain;
				ctx.setLineDash([0, grain * 1.45]);
				ctx.beginPath();
				for (const offset of [-0.5, 0.5]) {
					const shift = offset * grain * 1.3;
					ctx.moveTo(neckX + side * head * 0.12 + shift, neckY - head * 0.08 + shift);
					ctx.quadraticCurveTo(controlX + shift, controlY + shift, tipX + shift, tipY + shift);
				}
				ctx.stroke();
				ctx.setLineDash([]);
			}
		}
	}

	function tick(now: number) {
		const delta = Math.min(0.04, (now - lastTime) / 1000);
		lastTime = now;
		let isMoving = false;

		for (const plant of plants) {
			if (plant.delay > 0) {
				plant.delay -= delta;
				isMoving = true;
				if (plant.delay <= 0) plant.target = 1;
			}
			const remaining = plant.target - plant.growth;
			if (Math.abs(remaining) > 0.002) {
				plant.growth += remaining * (1 - Math.exp(-plant.rate * delta));
				isMoving = true;
			} else {
				plant.growth = plant.target;
			}
			if (Math.abs(plant.bend) > 0.001 || Math.abs(plant.velocity) > 0.001) {
				plant.velocity += (-plant.bend * 48 - plant.velocity * 5) * delta;
				plant.bend += plant.velocity * delta;
				isMoving = true;
			} else {
				plant.bend = plant.velocity = 0;
			}
		}

		draw();
		frame = isMoving ? requestAnimationFrame(tick) : 0;
	}

	function wake() {
		if (frame) return;
		lastTime = performance.now();
		frame = requestAnimationFrame(tick);
	}

	function updateFull() {
		const tended = plants.reduce((n, p) => n + (p.target > 0.9 || p.delay > 0 ? 1 : 0), 0);
		const nextFull = plants.length > 0 && tended / plants.length > 0.97;
		if (nextFull !== isFull) {
			isFull = nextFull;
			options.onFullChange(isFull);
		}
	}

	function tend(x: number, y: number, push: number) {
		const radius = Math.min(150, Math.max(84, width * 0.11));
		for (const plant of plants) {
			// Aim at the middle of a grown stalk rather than its root
			const distance = Math.hypot(plant.x - x, (plant.y - plant.height * 0.4 - y) * 1.25);
			if (distance > radius) continue;
			const care = 1 - smoothstep(0.45, 1, distance / radius);
			// Growth is never taken back
			plant.target = Math.max(plant.target, care > 0.6 ? 1 : care);
			if (!options.reducedMotion) {
				const wind = push * care * plant.growth * 0.07;
				plant.velocity = Math.max(-5, Math.min(5, plant.velocity + wind));
			}
		}
		if (options.reducedMotion) {
			for (const plant of plants) plant.growth = plant.target;
			draw();
		} else {
			wake();
		}
		updateFull();
	}

	function handlePointer(event: PointerEvent) {
		const bounds = canvas.getBoundingClientRect();
		const x = event.clientX - bounds.left;
		const y = event.clientY - bounds.top;
		if (!lastPointer) {
			tend(x, y, 0);
		} else {
			// Fill in fast movements so no gap is left behind the pointer
			const dx = x - lastPointer.x;
			const steps = Math.min(12, Math.ceil(Math.hypot(dx, y - lastPointer.y) / 45) || 1);
			for (let step = 1; step <= steps; step++) {
				const t = step / steps;
				tend(lastPointer.x + dx * t, lastPointer.y + (y - lastPointer.y) * t, dx / steps);
			}
		}
		lastPointer = { x, y };
	}

	function forgetPointer() {
		lastPointer = null;
	}

	/** Spread from one point across the field, nearest plants first */
	function spread(originX: number, originY: number, radius: number, seconds: number) {
		for (const plant of plants) {
			if (plant.target === 1) continue;
			const distance = Math.hypot(plant.x - originX, plant.y - originY);
			if (distance > radius) continue;
			if (options.reducedMotion) plant.growth = plant.target = 1;
			else plant.delay = 0.01 + (distance / radius) * seconds;
		}
		if (options.reducedMotion) draw();
		else wake();
		updateFull();
	}

	const resizeObserver = new ResizeObserver(layout);
	resizeObserver.observe(canvas);
	layout();

	// A first small patch shows what the field can become
	const visibility = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			visibility.disconnect();
			spread(width * 0.7, height * 0.62, Math.max(90, width * 0.13), 0.9);
		},
		{ threshold: 0.45 }
	);
	visibility.observe(canvas);

	canvas.addEventListener('pointerdown', handlePointer);
	canvas.addEventListener('pointermove', handlePointer);
	canvas.addEventListener('pointerleave', forgetPointer);
	canvas.addEventListener('pointercancel', forgetPointer);

	return {
		growAll() {
			spread(width * 0.7, height * 0.62, width * 1.2, 2.6);
		},
		replant() {
			for (const plant of plants) {
				plant.target = 0;
				plant.delay = 0;
				if (options.reducedMotion) plant.growth = 0;
			}
			if (options.reducedMotion) draw();
			else wake();
			updateFull();
		},
		destroy() {
			cancelAnimationFrame(frame);
			resizeObserver.disconnect();
			visibility.disconnect();
			canvas.removeEventListener('pointerdown', handlePointer);
			canvas.removeEventListener('pointermove', handlePointer);
			canvas.removeEventListener('pointerleave', forgetPointer);
			canvas.removeEventListener('pointercancel', forgetPointer);
		}
	};
}
