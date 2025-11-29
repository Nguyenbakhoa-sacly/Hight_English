
import { Request, Response } from "express";
import UserSchema from "../models/userSchema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "secret-key"; // bạn nên lưu trong .env
export const UserController = {

  Register: async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;
      // Here you would typically add code to save the user to your database
      // Kiểm tra dữ liệu
      if (!name || !email || !password) {
        return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });
      }
      const existingUser = await UserSchema.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "Email đã được sử dụng" });
      }

      // Mã hóa mật khẩu
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new UserSchema({
        name,
        email,
        password: hashedPassword,
      });
      await newUser.save();

      return res.status(201).json({
        success: true,
        message: "Đăng ký thành công!",
      });
    } catch (error: any) {
      console.error("❌ Lỗi khi đăng ký người dùng:", error);
      return res.status(500).json({
        success: false,
        message: "Lỗi server, không thể đăng ký người dùng.",
      });
    }
  },

  Login: async (req: Request, res: Response) => {
    // Implement login logic here
    try {
      const { email, password } = req.body;
      // Kiểm tra dữ liệu
      if (!email || !password) {
        return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });
      }
      const user = await UserSchema.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Email hoặc mật khẩu không đúng" });
      }
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(400).json({ message: "Email hoặc mật khẩu không đúng" });
      }

      // Tạo token
      const token = jwt.sign(
        {
          id: user._id,
          email: user.email,
          role: user.role,
          level: user.level
        }, JWT_SECRET, { expiresIn: "7d" }
      );

      return res.status(200).json({
        success: true,
        message: "Đăng nhập thành công!",
        token
      });
    } catch (error: any) {
      console.error("❌ Lỗi khi đăng nhập người dùng:", error);
      return res.status(500).json({
        success: false,
        message: "Lỗi server, không thể đăng nhập người dùng.",
      });
    }
  }

}