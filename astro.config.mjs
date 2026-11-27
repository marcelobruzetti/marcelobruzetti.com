// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Whether any note in src/content/notes is published (not `draft: true`).
 * Used to keep the empty /notes/ page out of the sitemap until the first note ships.
 */
function hasPublishedNotes() {
	const notesDir = new URL('./src/content/notes/', import.meta.url);
	return readdirSync(notesDir)
		.filter((file) => /\.mdx?$/.test(file))
		.some((file) => {
			const source = readFileSync(new URL(file, notesDir), 'utf8');
			const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
			return !/^draft:\s*true\s*$/m.test(frontmatter);
		});
}

const notesPublished = hasPublishedNotes();

// https://astro.build/config
export default defineConfig({
	site: 'https://marcelobruzetti.com',
	integrations: [
		sitemap({
			filter: (page) => notesPublished || !new URL(page).pathname.startsWith('/notes'),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
