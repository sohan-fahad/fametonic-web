<script>
	import HeroSection from './components/hero-section.svelte';
	import Navbar from './components/navbar.svelte';

	let buttonClickedCount = $state(0);

	const handleClickCount = () => {
		buttonClickedCount++;
	};
</script>

<main class="flex min-h-screen flex-col bg-black">
	<Navbar {buttonClickedCount} />
	<HeroSection {buttonClickedCount} {handleClickCount} />
</main>
