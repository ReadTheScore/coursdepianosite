import { Router } from "express";
import { db } from "@workspace/db";
import { registrationsTable } from "@workspace/db";
import { SubmitRegistrationBody } from "@workspace/api-zod";

const router = Router();

router.post("/registrations", async (req, res) => {
  try {
    const parsed = SubmitRegistrationBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Validation error", details: parsed.error.issues });
      return;
    }
    const data = parsed.data;
    await db.insert(registrationsTable).values({
      fullName: data.fullName,
      age: data.age ?? null,
      email: data.email,
      phone: data.phone,
      course: data.course,
      format: data.format,
      level: data.level,
      availability: data.availability ?? null,
      message: data.message ?? null,
    });
    res.status(201).json({
      success: true,
      message: "Votre demande d'inscription a bien été reçue. Nous vous contacterons sous peu à l'adresse " + data.email + ".",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to submit registration");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
