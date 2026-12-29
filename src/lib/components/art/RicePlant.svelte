<script lang="ts" module>
	/** Growth stages in order: a page moves through them from top to bottom */
	export type RiceStage = 'root' | 'sprout' | 'growing' | 'flowering' | 'ripe';
</script>

<script lang="ts">
	import { grow } from '$lib/motion';

	let { stage, class: className = '' }: { stage: RiceStage; class?: string } = $props();

	const GROUND = 230;
	const X = 130;

	type Point = [number, number];
	type Leaf = { from: Point; to: Point; bow: number };
	type Head = { from: Point; control: Point; to: Point; count: number };

	const plants: Record<
		RiceStage,
		{ top: number; stalks: string[]; leaves: Leaf[]; heads: Head[]; rootDepth: number }
	> = {
		root: {
			top: 176,
			stalks: [`M${X} ${GROUND} C ${X} 220 ${X + 1} 212 ${X + 5} 202`],
			leaves: [{ from: [X, 222], to: [X + 20, 186], bow: 6 }],
			heads: [],
			rootDepth: 1
		},
		sprout: {
			top: 128,
			stalks: [`M${X} ${GROUND} C ${X} 205 ${X} 190 ${X + 2} 172`],
			leaves: [
				{ from: [X, 214], to: [X - 50, 168], bow: 16 },
				{ from: [X, 200], to: [X + 48, 146], bow: -18 },
				{ from: [X + 1, 182], to: [X + 8, 136], bow: -4 }
			],
			heads: [],
			rootDepth: 0.75
		},
		growing: {
			top: 52,
			stalks: [
				`M${X} ${GROUND} C ${X} 180 ${X} 140 ${X + 4} 100`,
				`M${X - 4} ${GROUND} C ${X - 8} 195 ${X - 14} 165 ${X - 22} 138`
			],
			leaves: [
				{ from: [X, 210], to: [X - 84, 138], bow: 28 },
				{ from: [X, 196], to: [X + 86, 122], bow: -30 },
				{ from: [X - 14, 166], to: [X - 58, 84], bow: 18 },
				{ from: [X + 1, 150], to: [X + 56, 70], bow: -20 },
				{ from: [X + 3, 112], to: [X + 12, 58], bow: -5 }
			],
			heads: [],
			rootDepth: 0.75
		},
		flowering: {
			top: 6,
			stalks: [
				`M${X} ${GROUND} C ${X} 180 ${X} 130 ${X + 3} 88`,
				`M${X - 4} ${GROUND} C ${X - 10} 190 ${X - 18} 150 ${X - 30} 116`
			],
			leaves: [
				{ from: [X, 212], to: [X - 90, 152], bow: 30 },
				{ from: [X, 198], to: [X + 90, 132], bow: -32 },
				{ from: [X - 16, 158], to: [X - 80, 90], bow: 22 },
				{ from: [X + 1, 142], to: [X + 66, 72], bow: -22 }
			],
			heads: [
				{ from: [X + 3, 88], control: [X + 6, 50], to: [X + 20, 14], count: 15 },
				{ from: [X - 30, 116], control: [X - 42, 86], to: [X - 48, 54], count: 12 }
			],
			rootDepth: 0.75
		},
		ripe: {
			top: 34,
			stalks: [
				`M${X} ${GROUND} C ${X} 180 ${X - 2} 120 ${X + 14} 72`,
				`M${X - 4} ${GROUND} C ${X - 10} 190 ${X - 14} 140 ${X - 34} 96`
			],
			leaves: [
				{ from: [X, 212], to: [X - 88, 168], bow: 30 },
				{ from: [X, 200], to: [X + 62, 160], bow: -26 },
				{ from: [X, 140], to: [X - 34, 56], bow: 12 }
			],
			heads: [
				{ from: [X + 14, 72], control: [X + 48, 6], to: [X + 84, 118], count: 22 },
				{ from: [X - 34, 96], control: [X - 68, 42], to: [X - 94, 134], count: 18 }
			],
			rootDepth: 0.75
		}
	};

	const roots = [
		'c -4 20 4 34 -2 62',
		'c -10 14 -26 18 -34 44',
		'c 10 12 24 20 32 40',
		'c -18 8 -44 8 -62 24',
		'c 18 6 42 6 60 26'
	];

	/** A leaf is two curves that meet at a point, so it tapers like a blade */
	function leafPath({ from, to, bow }: Leaf) {
		const dx = to[0] - from[0];
		const dy = to[1] - from[1];
		const length = Math.hypot(dx, dy);
		// Unit vector across the leaf
		const across: Point = [-dy / length, dx / length];
		const middle: Point = [
			(from[0] + to[0]) / 2 + bow * 0.4,
			(from[1] + to[1]) / 2 - Math.abs(bow)
		];
		const edge = (width: number) =>
			`${(middle[0] + across[0] * width).toFixed(1)} ${(middle[1] + across[1] * width).toFixed(1)}`;
		return `M${from[0]} ${from[1]} Q ${edge(4.5)} ${to[0]} ${to[1]} Q ${edge(-4.5)} ${from[0]} ${from[1]} Z`;
	}

	/** Grains sit at even distances, alternately on both sides of the head */
	function grains({ from, control, to, count }: Head) {
		const curve = Array.from({ length: 101 }, (_, i) => {
			const t = i / 100;
			const s = 1 - t;
			const at = (axis: 0 | 1) => s * s * from[axis] + 2 * s * t * control[axis] + t * t * to[axis];
			return { x: at(0), y: at(1), distance: 0 };
		});
		for (let i = 1; i < curve.length; i++) {
			curve[i].distance =
				curve[i - 1].distance +
				Math.hypot(curve[i].x - curve[i - 1].x, curve[i].y - curve[i - 1].y);
		}
		const total = curve[100].distance;

		return Array.from({ length: count }, (_, i) => {
			const distance = total * (0.12 + (i / (count - 1)) * 0.88);
			const index = Math.max(
				1,
				curve.findIndex((point) => point.distance >= distance - 0.001)
			);
			const point = curve[index];
			const angle = Math.atan2(point.y - curve[index - 1].y, point.x - curve[index - 1].x);
			const side = i % 2 ? 1 : -1;
			return {
				x: (point.x - Math.sin(angle) * side * 4.5).toFixed(1),
				y: (point.y + Math.cos(angle) * side * 4.5).toFixed(1),
				rotate: ((angle * 180) / Math.PI + side * 24).toFixed(1)
			};
		});
	}

	const plant = $derived(plants[stage]);
</script>

<svg
	{@attach grow}
	data-motion
	viewBox="0 {plant.top} 260 {312 - plant.top}"
	fill="none"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={className}
>
	<path data-part="ground" d="M0 {GROUND} H260" class="stroke-ink" stroke-width="1.5" />
	<g class="stroke-blue" stroke-width="1.5" opacity="0.55">
		{#each roots as root (root)}
			<path
				data-part="root"
				d="M{X} {GROUND} {root}"
				transform="translate({X} {GROUND}) scale({plant.rootDepth}) translate({-X} {-GROUND})"
			/>
		{/each}
	</g>
	<g class="stroke-blue" stroke-width="2.5">
		{#each plant.stalks as stalk (stalk)}<path data-part="stalk" d={stalk} />{/each}
	</g>
	<g class="fill-blue">
		{#each plant.leaves as leaf (leaf)}<path
				data-part="leaf"
				data-origin={leaf.from.join(' ')}
				d={leafPath(leaf)}
			/>{/each}
	</g>
	{#each plant.heads as head (head)}
		<path
			data-part="head"
			d="M{head.from[0]} {head.from[1]} Q {head.control[0]} {head.control[1]} {head.to[0]} {head
				.to[1]}"
			class="stroke-blue"
			stroke-width="1.5"
		/>
		{#each grains(head) as grain (grain)}
			<ellipse
				data-part="grain"
				rx="6"
				ry={stage === 'ripe' ? 3.2 : 2}
				transform="translate({grain.x} {grain.y}) rotate({grain.rotate})"
				class={stage === 'ripe' ? 'fill-blue' : 'fill-paper stroke-blue'}
				stroke-width="1.25"
			/>
		{/each}
	{/each}
	{#if stage === 'root'}
		<ellipse data-part="seed" cx={X} cy={GROUND + 1} rx="9" ry="5" class="fill-blue" />
	{/if}
</svg>
