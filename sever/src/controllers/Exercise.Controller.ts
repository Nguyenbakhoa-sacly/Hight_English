import { Request, Response } from "express";
import ExerciseGroupSchema from "../models/exerciseGroupSchema";


export const ExerciseController = {

  // tạo các mục lớn cho bài tập
  createExerciseGroup: async (req: Request, res: Response) => {
    try {
      const { title, level, desc, progress, questions, category } = req.body;
      // Kiểm tra dữ liệu không đủ
      if (!title || !level || !category) {
        return res.status(400).json({
          success: false,
          message: "Thiếu dữ liệu: title, level, category là bắt buộc.",
        });
      }
      // Kiểm tra nhóm đã tồn tại chưa
      const existed = await ExerciseGroupSchema.findOne({
        level,
        category,
      });

      if (existed) {
        return res.status(400).json({
          success: false,
          message: "Nhóm bài tập này đã tồn tại trong hệ thống!",
          data: existed,
        });
      }

      const newGroup = new ExerciseGroupSchema({
        title,
        level,
        desc,
        progress,
        category,
        questions: [],
      });
      await newGroup.save();
      return res.status(201).json({
        success: true,
        message: "Tạo nhóm bài tập thành công!",
        data: newGroup,
      })
    } catch (error: any) {
      console.error("Lỗi khi tạo nhóm bài tập:", error);
      return res.status(500).json({
        success: false,
        message: "Lỗi server, không thể tạo nhóm bài tập.",
      });
    }
  },

  // Tạo nhóm bài tập mới thêm vào questions
  createExercise: async (req: Request, res: Response) => {
    try {
      const {
        level, category, id_q, text, choices, answerIndex, hint, passage, prompt } = req.body;

      // ✅ Tạo nhóm bài tập
      // tìm group
      const group = await ExerciseGroupSchema.findOne({ level, category });
      if (!group) {
        return res.status(404).json({ message: "Không tìm thấy nhóm bài tập" });
      }
      // Push câu hỏi vào mảng questions
      group.questions.push({
        id_q,
        text,
        choices,
        answerIndex,
        hint,
        passage,
        prompt,
      });

      await group.save();
      return res.status(201).json({
        success: true,
        message: "Tạo bài tập thành công!",
        data: group,
      })

    } catch (error: any) {
      console.error("Lỗi khi tạo bài tập:", error);
      return res.status(500).json({
        success: false,
        message: "Lỗi server, không thể tạo bài tập.",
      });
    }
  },

  // lấy tất cả (nhóm bài tập và các bài tập nhỏ)
  getAllExerciseGroups: async (req: Request, res: Response) => {
    try {
      const groups = await ExerciseGroupSchema.find().lean();
      return res.status(200).json({
        success: true,
        total: groups.length,
        data: groups,
      });

    } catch (error: any) {
      console.error("Lỗi khi lấy danh sách nhóm bài tập:", error.message);

      return res.status(500).json({
        success: false,
        message: "Lỗi server khi lấy danh sách nhóm bài tập.",
        error: error.message,
      });
    }
  },

  // Lấy bài tập theo level
  getExerciseGroupsByLevel: async (req: Request, res: Response) => {
    try {
      const { level } = req.params;
      const groups = await ExerciseGroupSchema.find({ level });
      return res.status(200).json({
        success: true,
        data: groups,
      });
    } catch (error: any) {
      console.error("Lỗi khi lấy nhóm bài tập:", error);
      return res.status(500).json({
        success: false,
        message: "Lỗi server, không thể lấy nhóm bài tập.",
      });
    }
  },

  // Lấy nhóm bài tập nhỏ theo Id của mục bài tập
  getExerciseGroupsById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const group = await ExerciseGroupSchema.findById(id);

      if (!group) {
        return res.status(404).json({
          success: false,
          message: "Không tìm thấy nhóm bài tập!",
        });
      }
      return res.status(200).json({
        success: true,
        data: group,
      });
    } catch (error: any) {
      console.error("Lỗi khi lấy nhóm bài tập:", error);
      return res.status(500).json({
        success: false,
        message: "Lỗi server!",
      });
    }
  }
}