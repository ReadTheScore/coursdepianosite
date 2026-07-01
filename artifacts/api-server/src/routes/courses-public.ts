import { Router } from "express";
import { db } from "@workspace/db";
import { coursesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/courses", async (req, res) => {
  try {
    const courses = await db
      .select()
      .from(coursesTable)
      .where(eq(coursesTable.isActive, true));
    res.json(
      courses.map((c) => ({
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
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list courses");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
