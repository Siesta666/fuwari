import { type CollectionEntry, getCollection, render } from "astro:content";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import {
	getPostsLastModifiedMap,
	type PostLastModifiedMap,
} from "@utils/git-utils";
import { getCategoryUrl } from "@utils/url-utils.ts";

function findGitLastModified(
	postId: string,
	lastModMap: PostLastModifiedMap,
): Date | undefined {
	const normalizedId = postId.replace(/\\/g, "/");
	const candidates = [
		normalizedId,
		`${normalizedId}.md`,
		`${normalizedId}.mdx`,
	];

	for (const candidate of candidates) {
		if (lastModMap[candidate]) {
			const parsed = new Date(lastModMap[candidate]);
			if (!Number.isNaN(parsed.getTime())) {
				return parsed;
			}
		}
	}

	const lowerCandidates = new Set(candidates.map((c) => c.toLowerCase()));
	for (const [key, value] of Object.entries(lastModMap)) {
		if (lowerCandidates.has(key.toLowerCase())) {
			const parsed = new Date(value);
			if (!Number.isNaN(parsed.getTime())) {
				return parsed;
			}
		}
	}

	return undefined;
}

function resolvePostUpdatedDate(
	post: CollectionEntry<"posts">,
	lastModMap: PostLastModifiedMap,
): Date {
	const gitDate = findGitLastModified(post.id, lastModMap);
	const manualUpdated = post.data.updated
		? new Date(post.data.updated)
		: undefined;
	const validManual =
		manualUpdated && !Number.isNaN(manualUpdated.getTime())
			? manualUpdated
			: undefined;

	if (gitDate && validManual) {
		return validManual.getTime() > gitDate.getTime() ? validManual : gitDate;
	}
	if (gitDate) {
		return gitDate;
	}
	if (validManual) {
		return validManual;
	}
	return new Date(post.data.published);
}

function getPinnedPriority(pinned: boolean | number | undefined): number {
	return typeof pinned === "number" ? pinned : pinned ? 1 : 0;
}

function compareByPinnedAndUpdatedDesc(
	a: CollectionEntry<"posts">,
	b: CollectionEntry<"posts">,
): number {
	const pinA = getPinnedPriority(a.data.pinned);
	const pinB = getPinnedPriority(b.data.pinned);
	if (pinA !== pinB) {
		return pinB - pinA;
	}

	const updatedA = new Date(a.data.updated ?? a.data.published).getTime();
	const updatedB = new Date(b.data.updated ?? b.data.published).getTime();
	if (updatedA !== updatedB) {
		return updatedB - updatedA;
	}

	const publishedA = new Date(a.data.published).getTime();
	const publishedB = new Date(b.data.published).getTime();
	if (publishedA !== publishedB) {
		return publishedB - publishedA;
	}

	return a.slug.localeCompare(b.slug);
}

// Retrieve posts and sort them by publication date (used by Archive page)
async function getRawSortedPosts() {
	const allBlogPosts = await getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const sorted = allBlogPosts.sort((a, b) => {
		const dateA = new Date(a.data.published);
		const dateB = new Date(b.data.published);
		return dateA > dateB ? -1 : 1;
	});
	return sorted;
}

// Retrieve posts with Git last-modified date, pinned first, then sorted by updated date descending
export async function getSortedPosts() {
	const allBlogPosts = await getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});
	const lastModMap = getPostsLastModifiedMap();

	for (const post of allBlogPosts) {
		post.data.updated = resolvePostUpdatedDate(post, lastModMap);
	}

	const sorted = allBlogPosts.sort(compareByPinnedAndUpdatedDesc);

	for (let i = 1; i < sorted.length; i++) {
		sorted[i].data.nextSlug = sorted[i - 1].slug;
		sorted[i].data.nextTitle = sorted[i - 1].data.title;
	}
	for (let i = 0; i < sorted.length - 1; i++) {
		sorted[i].data.prevSlug = sorted[i + 1].slug;
		sorted[i].data.prevTitle = sorted[i + 1].data.title;
	}

	return sorted;
}
export type PostForList = {
	slug: string;
	data: CollectionEntry<"posts">["data"];
};
export async function getSortedPostsList(): Promise<PostForList[]> {
	const sortedFullPosts = await getRawSortedPosts();

	// delete post.body
	const sortedPostsList = sortedFullPosts.map((post) => ({
		slug: post.slug,
		data: post.data,
	}));

	return sortedPostsList;
}
export async function getSortedPostsListByUpdated(): Promise<PostForList[]> {
	const sortedFullPosts = await getSortedPosts();

	// delete post.body
	const sortedPostsList = sortedFullPosts.map((post) => ({
		slug: post.slug,
		data: post.data,
	}));

	return sortedPostsList;
}
export type Tag = {
	name: string;
	count: number;
};

export async function getTagList(): Promise<Tag[]> {
	const allBlogPosts = await getCollection<"posts">("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const countMap: { [key: string]: number } = {};
	allBlogPosts.forEach((post: { data: { tags: string[] } }) => {
		post.data.tags.forEach((tag: string) => {
			if (!countMap[tag]) countMap[tag] = 0;
			countMap[tag]++;
		});
	});

	// sort tags
	const keys: string[] = Object.keys(countMap).sort((a, b) => {
		return a.toLowerCase().localeCompare(b.toLowerCase());
	});

	return keys.map((key) => ({ name: key, count: countMap[key] }));
}

export type Category = {
	name: string;
	count: number;
	url: string;
};

export async function getCategoryList(): Promise<Category[]> {
	const allBlogPosts = await getCollection<"posts">("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});
	const count: { [key: string]: number } = {};
	allBlogPosts.forEach((post: { data: { category: string | null } }) => {
		if (!post.data.category) {
			const ucKey = i18n(I18nKey.uncategorized);
			count[ucKey] = count[ucKey] ? count[ucKey] + 1 : 1;
			return;
		}

		const categoryName =
			typeof post.data.category === "string"
				? post.data.category.trim()
				: String(post.data.category).trim();

		count[categoryName] = count[categoryName] ? count[categoryName] + 1 : 1;
	});

	const lst = Object.keys(count).sort((a, b) => {
		return a.toLowerCase().localeCompare(b.toLowerCase());
	});

	const ret: Category[] = [];
	for (const c of lst) {
		ret.push({
			name: c,
			count: count[c],
			url: getCategoryUrl(c),
		});
	}
	return ret;
}

export interface BlogStats {
	totalPosts: number;
	totalWords: number;
}

export async function getBlogStats(): Promise<BlogStats> {
	const allBlogPosts = await getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const renderedPosts = await Promise.all(
		allBlogPosts.map((post) => render(post)),
	);
	const totalWords = renderedPosts.reduce(
		(sum, { remarkPluginFrontmatter }) =>
			sum + (Number(remarkPluginFrontmatter.words) || 0),
		0,
	);

	return {
		totalPosts: allBlogPosts.length,
		totalWords,
	};
}
