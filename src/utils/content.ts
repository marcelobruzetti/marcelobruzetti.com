import { getCollection, type CollectionEntry } from 'astro:content';

type ProjectEntry = CollectionEntry<'projects'>;
type NoteEntry = CollectionEntry<'notes'>;

const byOrderThenId = (a: ProjectEntry, b: ProjectEntry) =>
	(a.data.order ?? Number.MAX_SAFE_INTEGER) - (b.data.order ?? Number.MAX_SAFE_INTEGER) ||
	a.id.localeCompare(b.id);

/** Public projects and experiments, each sorted by `order`, then by id. */
export async function getPublicProjects() {
	const entries = await getCollection('projects', ({ data }) => !data.draft);

	return {
		projects: entries.filter(({ data }) => data.kind === 'project').sort(byOrderThenId),
		experiments: entries.filter(({ data }) => data.kind === 'experiment').sort(byOrderThenId),
	};
}

/** Notes visible in this build: drafts are included only in development. */
export async function getVisibleNotes() {
	const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);

	return notes.sort(
		(a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf() || a.id.localeCompare(b.id),
	);
}

/** Published (non-draft) notes, newest first. */
export async function getPublishedNotes() {
	return (await getVisibleNotes()).filter(({ data }) => !data.draft);
}

export const formatMonthYear = (date: Date) =>
	new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);

export const formatFullDate = (date: Date) =>
	new Intl.DateTimeFormat('en', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(date);

const WORDS_PER_MINUTE = 220;

export function getReadingTime(note: NoteEntry) {
	const words = (note.body ?? '')
		.replace(/```[\s\S]*?```/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;

	return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}

export const padIndex = (index: number) => String(index + 1).padStart(2, '0');
