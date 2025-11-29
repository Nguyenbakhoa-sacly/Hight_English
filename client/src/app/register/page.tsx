"use client"

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { handleAPI } from "@/lib/handleAPI";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = () => {
    if (!name.trim() || !email.trim() || !password) {
      setError("Vui lòng điền đầy đủ thông tin.");
      return false;
    }
    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      return false;
    }
    if (password !== confirm) {
      setError("Mật khẩu xác nhận không khớp.");
      return false;
    }
    return true;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;
    setLoading(true);
    try {
      // adjust endpoint if your server expects a different path
      await handleAPI.post('/auth/register', { name, email, password });
      // on success, redirect to login
      router.push('/login');
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || 'Đăng ký thất bại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-b from-neutral-50 to-neutral-100">
      <div className="w-full max-w-4xl mx-auto px-6 py-10">
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 bg-linear-to-b from-white to-white/95">
              <header className="mb-6">
                <h2 className="text-2xl font-semibold">Tạo tài khoản mới</h2>
                <p className="text-sm text-muted-foreground mt-2">Đăng ký để bắt đầu học và theo dõi tiến bộ của bạn.</p>
              </header>

              <form onSubmit={onSubmit} className="space-y-4">
                {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{error}</div>}

                <div className="flex flex-col gap-2">
                  <Label>Họ và tên</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nguyen Van A" />
                </div>

                <div className="flex flex-col gap-2">
                  <Label>Email</Label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>

                <div className="flex flex-col gap-2">
                  <Label>Mật khẩu</Label>
                  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mật khẩu" />
                </div>

                <div className="flex flex-col gap-2">
                  <Label>Xác nhận mật khẩu</Label>
                  <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Xác nhận mật khẩu" />
                </div>

                <div>
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading ? 'Đang đăng ký...' : 'Đăng ký'}
                  </Button>
                </div>
              </form>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                Đã có tài khoản? <Link href="/login" className="text-primary hover:underline">Đăng nhập</Link>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center justify-center p-8 bg-linear-to-br from-pink-600 to-rose-500 text-white">
              <h3 className="text-xl font-semibold mb-2">Gia nhập cộng đồng học tiếng Anh</h3>
              <p className="text-sm opacity-90">Tham gia để luyện tập theo trình độ, nhận gợi ý và cải thiện kỹ năng mỗi ngày.</p>
              <ul className="mt-4 text-sm space-y-2">
                <li>• Bài tập theo mức độ (Basic → Advanced)</li>
                <li>• Gợi ý & phản hồi tức thì</li>
                <li>• Lưu tiến bộ & thống kê</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
