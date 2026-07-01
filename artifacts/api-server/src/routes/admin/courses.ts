import { Router } from "express";
import { db } from "@workspace/db";
import { coursesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

const toDto = (c: typeof coursesTable.$inferSelect) => ({
  id: c.id,
  slug: c.slug,
  title: c.title,
  description: c.description,
  longDescription: c.longDescription ?? null,
  ageGroup: c.ageGroup,
  format: c.format,
  levels: c.levels,
  duration: c.duration,
  isActive: c.isActive,
  isFull: c.isFull,
  imageGlyph: c.imageGlyph ?? null,
});

router.get("/admin/courses", requireAdmin, async (req, res) => {
  try {
    const rows = await db.select().from(coursesTable).orderBy(coursesTable.id);
    res.json(rows.map(toDto));
  } catch (err) {
    req.log.error({ err }, "Failed to list admin courses");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/courses/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { title, description, longDescription, ageGroup, format, levels, duration, isActive, isFull, imageGlyph } = req.body;
    const [updated] = await db
      .update(coursesTable)
      .set({
        title,
        description,
        longDescription: longDescription ?? null,
        ageGroup,
        format,
        levels,
        duration,
        isActive,
        isFull,
        imageGlyph: imageGlyph ?? null,
        updatedAt: new Date(),
      })
      .where(eq(coursesTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Cours introuvable" });
      return;
    }
    res.json(toDto(updated));
  } catch (err) {
    req.log.error({ err }, "Failed to update course");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
