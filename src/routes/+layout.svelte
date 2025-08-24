<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Fametonic - Turn social media into a profitable career</title>
	<meta property="og:title" content="Fametonic - Turn social media into a profitable career" />
	<meta
		property="og:description"
		content="Fametonic is a platform that helps you turn social media into a profitable career."
	/>
	<meta property="og:image" content={favicon} />
</svelte:head>

{@render children?.()}
