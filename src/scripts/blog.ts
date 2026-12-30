import type { CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'blog'>;

/** Reading time at about 220 words a minute. The list of sources is not counted. */
export const minutes = (post: Post) => Math.max(1, Math.round((post.body ?? '').split(/^#+ sources/im)[0].split(/\s+/).length / 220));
export const newestFirst = (a: Post, b: Post) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
export const day = (post: Post) => post.data.pubDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).toLowerCase();
