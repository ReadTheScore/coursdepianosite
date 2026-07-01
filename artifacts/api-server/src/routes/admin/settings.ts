import { Router } from "express";
import { db } from "@workspace/db";
import { settingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

const DEFAULTS: Record<string, string> = {
  contactEmail: "info@mypianopdf.com",
  registrationEnabled: "true",
};

async function getSetting(key: string): Promise<string> {
  const [row] = await db.select().from(settingsTable).where(eq(settingsTable.key, key));
  return row?.value ?? DEFAULTS[key] ?? "";
}

router.get("/admin/settings", requireAdmin, async (req, res) => {
  try {
    const contactEmail = await getSetting("contactEmail");
    const registrationEnabled = await getSetting("registrationEnabled");
    res.json({
      contactEmail,
      registrationEnabled: registrationEnabled === "true",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/settings", requireAdmin, async (req, res) => {
  try {
    const { contactEmail, registrationEnabled } = req.body;
    const updates: { key: string; value: string }[] = [
      { key: "contactEmail", value: String(contactEmail) },
      { key: "registrationEnabled", value: String(registrationEnabled) },
    ];
    for (const { key, value } of updates) {
      const existing = await db.select().from(settingsTable).where(eq(settingsTable.key, key));
      if (existing.length > 0) {
        await db.update(settingsTable).set({ value, updatedAt: new Date() }).where(eq(settingsTable.key, key));
      } else {
        await db.insert(settingsTable).values({ key, value });
      }
    }
    res.json({ contactEmail, registrationEnabled });
  } catch (err) {
    req.log.error({ err }, "Failed to update settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
