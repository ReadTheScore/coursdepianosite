import { Router } from "express";
import { db } from "@workspace/db";
import { contactsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

const toDto = (c: typeof contactsTable.$inferSelect) => ({
  id: c.id,
  name: c.name,
  email: c.email,
  subject: c.subject,
  message: c.message,
  status: c.status,
  createdAt: c.createdAt.toISOString(),
});

router.get("/admin/contacts", requireAdmin, async (req, res) => {
  try {
    const { status } = req.query;
    let rows;
    if (status) {
      rows = await db.select().from(contactsTable).where(eq(contactsTable.status, String(status)));
    } else {
      rows = await db.select().from(contactsTable).orderBy(contactsTable.createdAt);
    }
    res.json(rows.map(toDto).reverse());
  } catch (err) {
    req.log.error({ err }, "Failed to list contacts");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/admin/contacts/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { status } = req.body;
    const [updated] = await db
      .update(contactsTable)
      .set({ status })
      .where(eq(contactsTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Message introuvable" });
      return;
    }
    res.json(toDto(updated));
  } catch (err) {
    req.log.error({ err }, "Failed to update contact");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
