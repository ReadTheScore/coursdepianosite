import { Router } from "express";
import bcrypt from "bcryptjs";
import { db } from "@workspace/db";
import { adminUsersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

router.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ error: "Courriel et mot de passe requis" });
      return;
    }
    const [user] = await db.select().from(adminUsersTable).where(eq(adminUsersTable.email, email));
    if (!user) {
      res.status(401).json({ error: "Identifiants invalides" });
      return;
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Identifiants invalides" });
      return;
    }
    (req.session as { adminId?: number }).adminId = user.id;
    res.json({ id: user.id, email: user.email });
  } catch (err) {
    req.log.error({ err }, "Login failed");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true });
  });
});

router.get("/admin/me", requireAdmin, async (req, res) => {
  try {
    const adminId = (req.session as { adminId?: number }).adminId!;
    const [user] = await db.select().from(adminUsersTable).where(eq(adminUsersTable.id, adminId));
    if (!user) {
      res.status(401).json({ error: "Non authentifié" });
      return;
    }
    res.json({ id: user.id, email: user.email });
  } catch (err) {
    req.log.error({ err }, "Failed to get admin me");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/change-password", requireAdmin, async (req, res) => {
  try {
    const adminId = (req.session as { adminId?: number }).adminId!;
    const { currentPassword, newPassword } = req.body;
    const [user] = await db.select().from(adminUsersTable).where(eq(adminUsersTable.id, adminId));
    if (!user) {
      res.status(404).json({ error: "Utilisateur introuvable" });
      return;
    }
    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      res.status(400).json({ error: "Mot de passe actuel incorrect" });
      return;
    }
    const hash = await bcrypt.hash(newPassword, 12);
    await db.update(adminUsersTable).set({ passwordHash: hash }).where(eq(adminUsersTable.id, adminId));
    res.json({ success: true, message: "Mot de passe modifié avec succès." });
  } catch (err) {
    req.log.error({ err }, "Failed to change password");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
