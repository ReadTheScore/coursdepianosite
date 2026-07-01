import { Router } from "express";
import { db } from "@workspace/db";
import { contactsTable, registrationsTable, ordersTable, postsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "../../lib/auth";

const router = Router();

router.get("/admin/dashboard", requireAdmin, async (req, res) => {
  try {
    const [{ count: unreadMessages }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(contactsTable)
      .where(eq(contactsTable.status, "non_lu"));

    const [{ count: pendingRegistrations }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(registrationsTable)
      .where(eq(registrationsTable.status, "nouveau"));

    const [{ count: totalOrders }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(ordersTable);

    const [{ count: publishedPosts }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(postsTable)
      .where(eq(postsTable.status, "publie"));

    const recentContacts = await db
      .select()
      .from(contactsTable)
      .orderBy(sql`created_at desc`)
      .limit(3);

    const recentRegistrations = await db
      .select()
      .from(registrationsTable)
      .orderBy(sql`created_at desc`)
      .limit(3);

    const recentOrders = await db
      .select()
      .from(ordersTable)
      .orderBy(sql`created_at desc`)
      .limit(3);

    const activity = [
      ...recentContacts.map((c) => ({
        type: "message",
        description: `Message de ${c.name} — ${c.subject}`,
        createdAt: c.createdAt.toISOString(),
      })),
      ...recentRegistrations.map((r) => ({
        type: "inscription",
        description: `Inscription de ${r.fullName} — ${r.course}`,
        createdAt: r.createdAt.toISOString(),
      })),
      ...recentOrders.map((o) => ({
        type: "commande",
        description: `Commande de ${o.customerName} — ${o.total} $`,
        createdAt: o.createdAt.toISOString(),
      })),
    ]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    res.json({
      unreadMessages,
      pendingRegistrations,
      totalOrders,
      publishedPosts,
      recentActivity: activity,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
