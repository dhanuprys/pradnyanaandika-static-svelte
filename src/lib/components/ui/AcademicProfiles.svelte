<script lang="ts">
	import { ACADEMIC_PROFILES } from '$cms/site';
	import sintaLogo from '$lib/assets/images/sinta.png';

	let { class: className = '' }: { class?: string } = $props();
	const labelId = $props.id();

	const linkClass =
		'inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-blue';
</script>

<!-- The logos keep their official shapes and colors so they are recognized at a glance -->
<div class={className}>
	<p id={labelId} class="text-sm text-ink-soft">Lihat publikasi di</p>
	<ul aria-labelledby={labelId} class="mt-1 flex flex-wrap gap-x-6">
		<li>
			<a
				href={ACADEMIC_PROFILES.scholar}
				target="_blank"
				rel="noopener noreferrer external"
				class={linkClass}
			>
				<svg viewBox="0 0 24 24" fill="#4285F4" aria-hidden="true" class="size-6">
					<path
						d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"
					/>
				</svg>
				Google Scholar
			</a>
		</li>
		<li>
			<a
				href={ACADEMIC_PROFILES.sinta}
				target="_blank"
				rel="noopener noreferrer external"
				class={linkClass}
			>
				<img src={sintaLogo} alt="" width="128" height="128" class="size-6" />
				SINTA
			</a>
		</li>
		<li>
			<a
				href={ACADEMIC_PROFILES.orcid}
				target="_blank"
				rel="noopener noreferrer external"
				class={linkClass}
			>
				<svg viewBox="0 0 24 24" fill="#A6CE39" aria-hidden="true" class="size-6">
					<path
						d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"
					/>
				</svg>
				ORCID
			</a>
		</li>
	</ul>
</div>
