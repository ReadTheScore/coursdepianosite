import type { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session && (req.session as { adminId?: number }).adminId) {
    next();
  } else {
    res.status(401).json({ error: "Non authentifié" });
  }
}
