import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";

const router = Router();

router.post("/orders", async (req, res) => {
  try {
    const { customerName, customerEmail, items, total } = req.body;
    if (!customerName || !customerEmail || !items || total === undefined) {
      res.status(400).json({ error: "Champs manquants" });
      return;
    }
    await db.insert(ordersTable).values({
      customerName,
      customerEmail,
      items,
      total: String(total),
      status: "recue",
    });
    res.status(201).json({
      success: true,
      message: "Commande reçue ! Nous vous contacterons pour la suite.",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to submit order");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
