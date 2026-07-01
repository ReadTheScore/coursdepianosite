import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

const toDto = (p: typeof productsTable.$inferSelect) => ({
  id: p.id,
  name: p.name,
  price: parseFloat(p.price),
  category: p.category,
  description: p.description,
  longDescription: p.longDescription ?? null,
  imageGlyph: p.imageGlyph ?? null,
  inStock: p.inStock,
  stockQuantity: p.stockQuantity,
  status: p.status,
});

router.get("/admin/products", requireAdmin, async (req, res) => {
  try {
    const rows = await db.select().from(productsTable).orderBy(productsTable.id);
    res.json(rows.map(toDto));
  } catch (err) {
    req.log.error({ err }, "Failed to list admin products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/products", requireAdmin, async (req, res) => {
  try {
    const { name, price, category, description, longDescription, imageGlyph, stockQuantity, status } = req.body;
    const [created] = await db
      .insert(productsTable)
      .values({
        name,
        price: String(price),
        category,
        description,
        longDescription: longDescription ?? null,
        imageGlyph: imageGlyph ?? null,
        stockQuantity: stockQuantity ?? 99,
        inStock: (stockQuantity ?? 99) > 0,
        status: status ?? "brouillon",
      })
      .returning();
    res.status(201).json(toDto(created));
  } catch (err) {
    req.log.error({ err }, "Failed to create product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/products/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { name, price, category, description, longDescription, imageGlyph, stockQuantity, status } = req.body;
    const [updated] = await db
      .update(productsTable)
      .set({
        name,
        price: String(price),
        category,
        description,
        longDescription: longDescription ?? null,
        imageGlyph: imageGlyph ?? null,
        stockQuantity: stockQuantity ?? 99,
        inStock: (stockQuantity ?? 99) > 0,
        status,
      })
      .where(eq(productsTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Produit introuvable" });
      return;
    }
    res.json(toDto(updated));
  } catch (err) {
    req.log.error({ err }, "Failed to update product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/products/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(productsTable).where(eq(productsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "Failed to delete product");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
