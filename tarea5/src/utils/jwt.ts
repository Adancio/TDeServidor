import jwt from "jsonwebtoken";

export interface JwtPayload {
  id: string;
  email: string;
  role: "user" | "admin";
}

export const signToken = (payload: JwtPayload): string => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || "1h";

  if (!secret) {
    throw new Error("La variable de entorno JWT_SECRET no esta definida");
  }

  return jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions);
};

export const verifyToken = (token: string): JwtPayload => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("La variable de entorno JWT_SECRET no esta definida");
  }

  return jwt.verify(token, secret) as JwtPayload;
};
