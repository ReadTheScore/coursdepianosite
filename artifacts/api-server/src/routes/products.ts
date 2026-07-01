import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/products", async (req, res) => {
  try {
    const { category } = req.query;
    let products;
    if (category && typeof category === "string") {
      products = await db.select().from(productsTable).where(eq(productsTable.category, category));
    } else {
      products = await db.select().from(productsTable).orderBy(productsTable.id);
    }
    const result = products.map((p) => ({
      id: p.id,
      name: p.name,
      price: parseFloat(p.price),
      category: p.category,
      description: p.description,
      longDescription: p.longDescription ?? null,
      imageGlyph: p.imageGlyph ?? null,
      inStock: p.inStock,
    }));
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid product ID" });
      return;
    }
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      category: product.category,
      description: product.description,
      longDescription: product.longDescription ?? null,
      imageGlyph: product.imageGlyph ?? null,
      inStock: product.inStock,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get product");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
