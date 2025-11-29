
"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { handleAPI } from "@/lib/handleAPI";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Vui lòng nhập email và mật khẩu.");
      return;
    }
    setLoading(true);
    try {
      // try login (endpoint may be adjusted to your backend)
      // await handleAPI.post("/auth/login", { email, password });
      console.log(email, password)
      // redirect to home or dashboard
      // router.push("/");
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || "Đăng nhập thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-b from-neutral-50 to-neutral-100">
      <div className="w-full max-w-4xl mx-auto px-6 py-10">
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 bg-linear-to-r from-white to-white/95">
              <header className="mb-6">
                <h2 className="text-2xl font-semibold">Đăng nhập</h2>
                <p className="text-sm text-muted-foreground mt-2">Đăng nhập để tiếp tục học tiếng Anh với bài tập, bài kiểm tra và theo dõi tiến bộ của bạn.</p>
              </header>
              <form onSubmit={submit} className="space-y-4">
                {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{error}</div>}

                <div className="flex flex-col gap-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label>Mật khẩu</Label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="inline-flex items-center gap-2">
                    <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-border" />
                    <span>Ghi nhớ đăng nhập</span>
                  </label>
                  <Link href="/" className="text-sm text-primary hover:underline">Quên mật khẩu?</Link>
                </div>

                <div>
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                  </Button>
                </div>

                <div className="mt-6 text-center text-sm text-muted-foreground">
                  Chưa có tài khoản? <Link href="/register" className="text-primary hover:underline">Đăng ký</Link>
                </div>
              </form>

            </div>

            <div className="hidden md:flex flex-col items-center justify-center p-8 bg-linear-to-br from-pink-600 to-rose-500 text-white">
              <h3 className="text-xl font-semibold mb-2">Học tiếng Anh hiệu quả</h3>
              <p className="text-sm opacity-90">Luyện tập theo trình độ, làm bài kiểm tra, và theo dõi tiến bộ mỗi ngày.</p>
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