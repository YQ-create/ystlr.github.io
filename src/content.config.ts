import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			tags: z.array(z.string()).default([]),
			// 统一主题：跨文章/知识/发现联动的主题标签
			topics: z.array(z.string()).default([]),
			// 首页「精选文章」优先展示 featured: true 的几篇，不够再用最新的补
			featured: z.boolean().default(false),
			draft: z.boolean().default(false),
		}),
});

// 知识库：独立于文章的笔记/知识条目，可带分类与标签，用于「知识库」页。
const knowledge = defineCollection({
	loader: glob({ base: './src/content/knowledge', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			// 分类（如「前端」「工具」「阅读」），用于知识库页分组
			category: z.string().default('未分类'),
			tags: z.array(z.string()).default([]),
			// 学习阶段（独立受控字段，避免与主题标签顺序混淆）
			stage: z.enum(['入门', '核心', '进阶', '实战']).optional(),
			// 统一主题：跨文章/知识/发现联动的主题标签
			topics: z.array(z.string()).default([]),
			// 前置知识：学习路径里建议先看的知识条目 id
			prerequisites: z.array(z.string()).default([]),
			// 置顶
			pinned: z.boolean().default(false),
			draft: z.boolean().default(false),
			// 封面图（可选）
			cover: z.optional(image()),
		}),
});

// 动态（说说）：短内容时间线，一条一句话/一段话，可带位置，正文用 Markdown。
const dynamic = defineCollection({
	loader: glob({ base: './src/content/dynamic', pattern: '**/*.md' }),
	schema: () =>
		z.object({
			date: z.coerce.date(),
			location: z.string().optional(),
		}),
});

export const collections = { blog, knowledge, dynamic };
