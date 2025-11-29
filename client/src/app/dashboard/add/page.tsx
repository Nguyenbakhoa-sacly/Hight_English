"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { handleAPI } from "@/lib/handleAPI";
import { Spinner } from "@/components/ui/spinner";
import { ExerciseQuestion } from "@/lib/exercise.types";

export default function AddExercisePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<ExerciseQuestion>({
    level: "basic",
    category: "vocabulary",
    id_q: uuidv4(),
    text: "",
    choices: ["", "", "", ""],
    answerIndex: 0,
    hint: "",
    passage: "",
    prompt: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true)
    try {
      console.log("📦 Dữ liệu gửi lên:", formData);
      // gọi API POST ở đây, ví dụ:
      const res: any = await handleAPI.post("/exercises", formData)
      console.log(res)
      if (res.data.success) {
        toast.success("Bài tập của bạn đã được lưu lên hệ thống.")
        setFormData({
          level: "basic",
          category: "vocabulary",
          id_q: uuidv4(),
          text: "",
          choices: ["", "", "", ""],
          answerIndex: 0,
          hint: "",
          passage: "",
          prompt: "",
        })
      }
    } catch (error: any) {
      console.error("❌ Lỗi khi gửi bài tập:", error);
    } finally {
      setIsLoading(false)
    }
  };


  return (
    <Card className="p-6 space-y-6">
      <h3 className="text-xl font-semibold mb-2">Thêm câu hỏi</h3>
      {/* Form thông tin chung */}
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Khu vực câu hỏi */}
        <div className=" space-y-4">
          <div className="flex flex-col gap-2">
            <Label>Text</Label>
            <Textarea
              placeholder="Nhập nội dung câu hỏi"
              value={formData.text}
              onChange={(e) =>
                setFormData({ ...formData, text: e.target.value })
              }
            />
          </div>
          {["A", "B", "C", "D"].map((label, index) => (
            <div key={index} className="flex flex-col gap-2">
              <Label>Choice {label}</Label>
              <Input
                placeholder={`Choice ${label}`}
                value={formData.choices[index]}
                onChange={(e) => {
                  const updated = [...formData.choices];
                  updated[index] = e.target.value;
                  setFormData({ ...formData, choices: updated });
                }}
              />
            </div>
          ))}

          <div className="flex flex-col gap-2">
            <Label>Answer(Đáp án đúng (0–3))</Label>
            <Input
              type="number"
              min="0"
              max="3"
              value={formData.answerIndex}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  answerIndex: Number(e.target.value),
                })
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Hint</Label>
            <Input
              placeholder="Gợi ý cho người học"
              value={formData.hint}
              onChange={(e) =>
                setFormData({ ...formData, hint: e.target.value })
              }
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Prompt</Label>
            <Input
              placeholder=""
              value={formData.prompt}
              onChange={(e) =>
                setFormData({ ...formData, prompt: e.target.value })
              }
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Passage</Label>
            {/* <Input
              placeholder=""
              value={formData.prompt}
              onChange={(e) =>
                setFormData({ ...formData, prompt: e.target.value })
              }
            /> */}
            <Textarea
              value={formData.passage}
              onChange={(e) =>
                setFormData({ ...formData, passage: e.target.value })
              }
              placeholder="Type your message here." />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label>Cấp độ</Label>
            <Select
              value={formData.level}
              onValueChange={(value) =>
                setFormData({
                  ...formData,
                  level: value as ExerciseQuestion["level"],
                })
              }
            >
              <SelectTrigger className="w-full bg-transparent">
                <SelectValue placeholder="Level bài tập" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Cấp độ</SelectLabel>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Loại</Label>
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData({
                  ...formData,
                  category: value as ExerciseQuestion["category"],
                })
              }
            >
              <SelectTrigger className="w-full bg-transparent">
                <SelectValue placeholder="Chọn loại bài tập" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Loại bài tập</SelectLabel>
                  <SelectItem value="vocabulary">Vocabulary</SelectItem>
                  <SelectItem value="grammar">Grammar</SelectItem>
                  <SelectItem value="reading">Reading</SelectItem>
                  <SelectItem value="listening">Listening</SelectItem>
                  <SelectItem value="writing">Writing</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button className="bg-pink-700 text-white" type="submit">
            {isLoading ? <Spinner /> : ''}
            Lưu bài tập
          </Button>
          <Button variant="ghost" type="button">
            Hủy
          </Button>
        </div>
      </form>
    </Card>
  );
}
