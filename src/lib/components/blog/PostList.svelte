<script lang="ts">
	import { resolve } from '$app/paths';
	import type { BlogPost } from '$cms';
	import { formatDate } from '$lib/format';
	import { reveal } from '$lib/motion';

	let { posts, detailed = false }: { posts: BlogPost[]; detailed?: boolean } = $props();
</script>

<ul class="border-t border-rule">
	{#each posts as post (post.slug)}
		<li {@attach reveal} data-motion>
			<a
				href={resolve(`/blogs/${post.slug}`)}
				class="group grid gap-x-16 gap-y-2 border-b border-rule py-7
				{detailed ? 'lg:grid-cols-[12rem_minmax(0,1fr)] lg:py-9' : ''}"
			>
				<div class={detailed ? 'lg:col-start-2' : ''}>
					<svelte:element
						this={detailed ? 'h2' : 'h3'}
						class="leading-snug font-medium tracking-tight text-pretty transition-colors group-hover:text-blue
						{detailed ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}"
					>
						{post.metadata.title}
					</svelte:element>
					{#if detailed}
						<p class="mt-2 max-w-2xl leading-relaxed text-ink-soft">{post.metadata.description}</p>
					{/if}
				</div>
				<div class="text-ink-soft {detailed ? 'lg:col-start-1 lg:row-start-1 lg:pt-1.5' : ''}">
					<time datetime={post.metadata.date}>{formatDate(post.metadata.date)}</time>
					{#if detailed}<p>{post.readingTime}</p>{/if}
				</div>
			</a>
		</li>
	{/each}
</ul>
