import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import twAutoReference from 'vite-plugin-tailwind-autoreference';

export default defineConfig({
	plugins: [
		twAutoReference({
			cssRoot: 'src/app.css',
		}),
		tailwindcss(),
		sveltekit(),
	]
});
