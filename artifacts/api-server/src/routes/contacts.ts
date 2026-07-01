import { Router } from "express";
import { db } from "@workspace/db";
import { contactsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/contacts", async (req, res) => {
  try {
    const parsed = SubmitContactBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Validation error", details: parsed.error.issues });
      return;
    }
    const data = parsed.data;
    await db.insert(contactsTable).values({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });
    res.status(201).json({
      success: true,
      message: "Votre message a bien été reçu. Nous vous répondrons dans les plus brefs délais.",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to submit contact");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
