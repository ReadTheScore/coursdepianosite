import { Router } from "express";
import { db } from "@workspace/db";
import { postsTable, productsTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router = Router();

router.get("/summary", async (req, res) => {
  try {
    const [{ count: totalPosts }] = await db.select({ count: sql<number>`count(*)::int` }).from(postsTable);
    const [{ count: totalProducts }] = await db.select({ count: sql<number>`count(*)::int` }).from(productsTable);
    const recentPosts = await db.select().from(postsTable).orderBy(postsTable.id).limit(3);
    const categories = await db.selectDistinct({ category: postsTable.category }).from(postsTable);

    res.json({
      totalPosts,
      totalProducts,
      recentPosts: recentPosts.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        content: p.content,
        category: p.category,
        publishedAt: p.publishedAt,
        imageGlyph: p.imageGlyph ?? null,
      })),
      featuredCategories: categories.map((c) => c.category),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
