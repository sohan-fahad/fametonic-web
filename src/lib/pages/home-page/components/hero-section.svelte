<script>
	import Text from '$lib/components/ui/text/text.svelte';
</script>

<div class="hero-section">
	<div class="wrapper">
		<div>
			<div class="space-y-4">
				<div>
					<Text
						class="text-center !font-urbanist text-2xl font-bold text-white md:text-left md:text-4xl"
					>
						Want to Turn Social Media Into a Profitable Career?
					</Text>
					<Text
						class="relative text-center font-urbanist text-2xl font-bold !text-secondary text-shadow-primary md:text-left md:text-4xl"
					>
						Discover your way to success with Fametonic
					</Text>
				</div>

				<ul class="items">
					<li class="item">
						<span>✨</span>
						<span>Start growing your influence right away—no waiting required!</span>
					</li>
					<li class="item">
						<span>✨</span>
						<span>Create viral TikToks and Reels step by step with easy-to-follow lessons</span>
					</li>
					<li class="item">
						<span>✨</span>
						<span>Use a Personal AI Worker to boost your content</span>
					</li>
					<li class="item">
						<span>✨</span>
						<span>Learn from expert-led courses designed for aspiring influencers</span>
					</li>
				</ul>
			</div>

			<div>
				<div class="get-started">
					<button class="">
						<Text class="text-xl font-black uppercase">Get Started</Text>
						<svg
							viewBox="0 0 24 24"
							stroke-width="2"
							stroke="currentColor"
							fill="none"
							stroke-linecap="round"
							stroke-linejoin="round"
							><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M9 6l6 6l-6 6" /></svg
						>
					</button>
					<span class="pt-1 text-center text-xs text-white"
						>1-minute quiz for personalized Insights</span
					>
				</div>

				<div class="mt-8 space-y-2 pb-10 md:pb-0">
					<Text class="text-center text-xs text-white/80 md:text-left">
						By clicking "Get Started", you agree with Terms and Conditions, Privacy Policy,
						Subscription Terms
					</Text>

					<Text class="text-center text-[10px] text-white/80 md:text-left">
						Fametonic 2025 ©All Rights Reserved.
					</Text>
				</div>
			</div>
		</div>
		<div>
			<img src="/hero-image.png" alt="" class="w-96 object-cover md:w-full" />
		</div>
	</div>
</div>

<style lang="postcss">
	.hero-section {
		@apply relative flex h-full flex-col items-center justify-center overflow-hidden bg-black;

		.wrapper {
			@apply container mx-auto flex flex-col-reverse items-center justify-center lg:flex-row;

			.items {
				@apply space-y-3 font-semibold text-white;

				.item {
					@apply flex items-start gap-3 font-medium;
				}
			}

			.get-started {
				@apply flex w-full flex-col-reverse items-center gap-2 pt-8 md:w-80 md:flex-col;

				button {
					@apply flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary backdrop-blur-2xl;

					box-shadow: 2px 2px 10px var(--secondary);

					svg {
						@apply h-6 w-6 stroke-white stroke-3;
					}
				}
			}
		}
	}
</style>
