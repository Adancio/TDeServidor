import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/User";
import { signToken } from "../utils/jwt";
import { AuthRequest } from "../middlewares/auth.middleware";

const SALT_ROUNDS = 10;

/**
 * POST /auth/register
 * Registra un nuevo usuario:
 * - Valida campos requeridos
 * - Valida que el correo no exista
 * - Encripta la contrasena con bcrypt
 * - Guarda el usuario en MongoDB
 * - Responde sin exponer la contrasena
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    // Validacion basica de campos requeridos antes de tocar la base de datos
    if (!name || !email || !password) {
      res.status(400).json({ message: "name, email y password son requeridos" });
      return;
    }

    // Validar que el correo no exista ya registrado
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      res.status(409).json({ message: "El correo ya esta registrado" });
      return;
    }

    // Encriptar la contrasena antes de guardarla
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Usuario registrado correctamente",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    // Si la validacion del esquema de Mongoose falla (ej. password corta,
    // email mal formado), Mongoose lanza un ValidationError aqui
    if (error instanceof Error && error.name === "ValidationError") {
      res.status(400).json({ message: error.message });
      return;
    }
    console.error("Error en register:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

/**
 * POST /auth/login
 * Valida credenciales y responde unicamente con { token }
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "email y password son requeridos" });
      return;
    }

    // Validar que el usuario exista
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      res.status(401).json({ message: "Credenciales invalidas" });
      return;
    }

    // Comparar la contrasena enviada contra el hash guardado
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ message: "Credenciales invalidas" });
      return;
    }

    // Generar JWT con la informacion minima necesaria del usuario
    const token = signToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    res.status(200).json({ token });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const me = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no autenticado" });
      return;
    }

    res.status(200).json({
      message: "Usuario autenticado",
      user: {
        id: req.user.id,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    console.error("Error en me:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
