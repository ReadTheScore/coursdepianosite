import { Router } from "express";
import { db } from "@workspace/db";
import { postsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

const slugify = (title: string) =>
  title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const toDto = (p: typeof postsTable.$inferSelect) => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  content: p.content,
  category: p.category,
  publishedAt: p.publishedAt,
  imageGlyph: p.imageGlyph ?? null,
  status: p.status,
});

router.get("/admin/posts", requireAdmin, async (req, res) => {
  try {
    const rows = await db.select().from(postsTable).orderBy(postsTable.id);
    res.json(rows.map(toDto).reverse());
  } catch (err) {
    req.log.error({ err }, "Failed to list posts");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/posts", requireAdmin, async (req, res) => {
  try {
    const { title, excerpt, content, category, publishedAt, imageGlyph, status } = req.body;
    const slug = slugify(title) + "-" + Date.now();
    const [created] = await db
      .insert(postsTable)
      .values({ slug, title, excerpt, content, category, publishedAt, imageGlyph: imageGlyph ?? null, status: status ?? "brouillon" })
      .returning();
    res.status(201).json(toDto(created));
  } catch (err) {
    req.log.error({ err }, "Failed to create post");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/posts/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { title, excerpt, content, category, publishedAt, imageGlyph, status } = req.body;
    const [updated] = await db
      .update(postsTable)
      .set({ title, excerpt, content, category, publishedAt, imageGlyph: imageGlyph ?? null, status })
      .where(eq(postsTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Article introuvable" });
      return;
    }
    res.json(toDto(updated));
  } catch (err) {
    req.log.error({ err }, "Failed to update post");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/posts/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(postsTable).where(eq(postsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "Failed to delete post");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
