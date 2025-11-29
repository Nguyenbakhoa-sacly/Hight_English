"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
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
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { ExerciseGroup } from "@/lib/exercise.types";

export default function AddGroupPage() {
  const [formData, setFormData] = useState<ExerciseGroup>(
    {
      title: "",
      desc: "",
      level: "basic",
      progress: 0,
      category: "vocabulary",
      questions: [],
    })
    ;
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res: any = await handleAPI.post("/group", formData)
      if (res.data.success) {
        toast.success(`${res.data.message}`)
        setFormData({
          title: "",
          level: "basic",
          progress: 0,
          desc: "",
          category: "vocabulary",
          questions: [],
        });
      }
    } catch (error: any) {
      toast.error("Lỗi khi gửi bài tập!");
    } finally {
      setIsLoading(false);
    }
  };
  console.log(formData)
  return (
    <Card className="p-6 space-y-6">
      <h3 className="text-xl font-semibold mb-2">Thêm nhóm bài tập mới</h3>

      {/* Form thông tin chung */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-2">
          <Label>Tiêu đề</Label>
          <Input
            name="title"
            placeholder="Tiêu đề bài tập"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Mô tả</Label>
          <Input
            name="desc"
            placeholder="Mô tả bài tập"
            value={formData.desc}
            onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label>Cấp độ</Label>
            <Select
              value={formData.level}
              onValueChange={(value) =>
                setFormData({
                  ...formData,
                  level: value as ExerciseGroup["level"],
                })
              }
            >
              <SelectTrigger className="w-full bg-transparent">
                <SelectValue placeholder="Level bài tập" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Level bài tập</SelectLabel>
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
                  category: value as ExerciseGroup["category"],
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
            Lưu
          </Button>
          <Button variant="ghost" type="button">
            Hủy
          </Button>
        </div>
      </form>
    </Card>
  );
}
