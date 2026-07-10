import { Request, Response, NextFunction } from "express";
import { verifyToken, JwtPayload } from "../utils/jwt";

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({ message: "No se proporciono un token de autenticacion" });
    return;
  }

  const parts = authHeader.split(" ");
  const [scheme, token] = parts;

  if (parts.length !== 2 || scheme !== "Bearer" || !token) {
    res.status(401).json({ message: "El formato del token debe ser: Bearer <token>" });
    return;
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token invalido o expirado" });
  }
};
