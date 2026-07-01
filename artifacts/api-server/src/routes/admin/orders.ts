import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

const toDto = (o: typeof ordersTable.$inferSelect) => ({
  id: o.id,
  customerName: o.customerName,
  customerEmail: o.customerEmail,
  items: o.items as object[],
  total: parseFloat(String(o.total)),
  status: o.status,
  createdAt: o.createdAt.toISOString(),
});

router.get("/admin/orders", requireAdmin, async (req, res) => {
  try {
    const rows = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
    res.json(rows.map(toDto).reverse());
  } catch (err) {
    req.log.error({ err }, "Failed to list orders");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/admin/orders/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { status } = req.body;
    const [updated] = await db
      .update(ordersTable)
      .set({ status })
      .where(eq(ordersTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Commande introuvable" });
      return;
    }
    res.json(toDto(updated));
  } catch (err) {
    req.log.error({ err }, "Failed to update order");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
