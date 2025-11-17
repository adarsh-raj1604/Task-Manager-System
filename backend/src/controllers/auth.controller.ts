import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;

      const user = await AuthService.register(name, email, password);

      return res.status(201).json({
        message: "User registered successfully",
        user,
      });
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const { accessToken, refreshToken, user } = await AuthService.login(
        email,
        password
      );

      return res.json({
        message: "Login successful",
        accessToken,
        refreshToken,
        user,
      });
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  static async refresh(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;

      const newAccessToken = await AuthService.refreshToken(refreshToken);

      return res.json({ accessToken: newAccessToken });
    } catch (err: any) {
      return res.status(401).json({ error: err.message });
    }
  }

  static async logout(req: Request, res: Response) {
    try {
      const userId = req.body.userId;

      await AuthService.logout(userId);

      return res.json({ message: "Logged out successfully" });
    } catch (err: any) {
      return res.status(500).json({ error: "Logout failed" });
    }
  }
}
