import { Router } from "express";
import { db } from "@workspace/db";
import { registrationsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

const toDto = (r: typeof registrationsTable.$inferSelect) => ({
  id: r.id,
  fullName: r.fullName,
  age: r.age ?? null,
  email: r.email,
  phone: r.phone,
  course: r.course,
  format: r.format,
  level: r.level,
  availability: r.availability ?? null,
  message: r.message ?? null,
  status: r.status,
  createdAt: r.createdAt.toISOString(),
});

router.get("/admin/registrations", requireAdmin, async (req, res) => {
  try {
    const { course, status } = req.query;
    let rows;
    if (course && status) {
      rows = await db.select().from(registrationsTable).where(
        and(eq(registrationsTable.course, String(course)), eq(registrationsTable.status, String(status)))
      );
    } else if (course) {
      rows = await db.select().from(registrationsTable).where(eq(registrationsTable.course, String(course)));
    } else if (status) {
      rows = await db.select().from(registrationsTable).where(eq(registrationsTable.status, String(status)));
    } else {
      rows = await db.select().from(registrationsTable).orderBy(registrationsTable.createdAt);
    }
    res.json(rows.map(toDto).reverse());
  } catch (err) {
    req.log.error({ err }, "Failed to list registrations");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/admin/registrations/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { status } = req.body;
    const [updated] = await db
      .update(registrationsTable)
      .set({ status })
      .where(eq(registrationsTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Inscription introuvable" });
      return;
    }
    res.json(toDto(updated));
  } catch (err) {
    req.log.error({ err }, "Failed to update registration");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/registrations/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(registrationsTable).where(eq(registrationsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "Failed to delete registration");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
