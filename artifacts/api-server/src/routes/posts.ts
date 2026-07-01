import { Router } from "express";
import { db } from "@workspace/db";
import { postsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/posts", async (req, res) => {
  try {
    const { category } = req.query;
    let posts;
    if (category && typeof category === "string") {
      posts = await db.select().from(postsTable).where(eq(postsTable.category, category));
    } else {
      posts = await db.select().from(postsTable).orderBy(postsTable.id);
    }
    const result = posts.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      category: p.category,
      publishedAt: p.publishedAt,
      imageGlyph: p.imageGlyph ?? null,
    }));
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list posts");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/posts/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const [post] = await db.select().from(postsTable).where(eq(postsTable.slug, slug));
    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      publishedAt: post.publishedAt,
      imageGlyph: post.imageGlyph ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get post");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
