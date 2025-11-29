"use client";

import React, { useState } from 'react'
import { useRouter } from "next/navigation";

type NotifyType = "success" | "error" | "info";

export const handleNotify = () => {

  const router = useRouter();
  const [notify, setNotify] = useState<{ show: boolean; type: NotifyType; message: string }>({
    show: false,
    type: "info",
    message: "",
  });
  const [isFinishing, setIsFinishing] = useState(false);

  const showNotify = (type: NotifyType, message: string, autoHide = 2000) => {
    setNotify({ show: true, type, message });
    if (autoHide > 0) {
      setTimeout(() => setNotify((s) => ({ ...s, show: false })), autoHide);
    }
  };

  const handleFinish = (allSubmitted: boolean) => {
    if (!allSubmitted) {
      showNotify("error", "Bạn chưa hoàn thành tất cả câu hỏi.");
      return;
    }
    if (isFinishing) return;
    setIsFinishing(true);
    showNotify("success", "Bạn đã hoàn thành bài!");
    setTimeout(() => {
      router.push("/levels/basic");
    }, 2000);
  };
  
  const NotifyComponent = () => (
    <div className="fixed top-6 right-6 z-50">
      <div
        className={`transition-transform transform ${notify.show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        aria-live="polite"
      >
        {notify.show && (
          <div
            className={`max-w-xs w-full rounded-lg shadow-lg overflow-hidden text-white flex items-start gap-3 p-4
              ${notify.type === "success"
                ? "bg-gradient-to-r from-green-500 to-emerald-400"
                : notify.type === "error"
                  ? "bg-gradient-to-r from-red-500 to-rose-400"
                  : "bg-gradient-to-r from-blue-500 to-sky-400"
              }`}
          >
            <div className="text-2xl">
              {notify.type === "success" ? "🎉" : notify.type === "error" ? "⚠️" : "ℹ️"}
            </div>
            <div className="flex-1">
              <div className="font-semibold">
                {notify.type === "success"
                  ? "Hoàn thành"
                  : notify.type === "error"
                    ? "Lỗi"
                    : "Thông báo"}
              </div>
              <div className="text-sm mt-1">{notify.message}</div>
            </div>
            <button
              onClick={() => setNotify((s) => ({ ...s, show: false }))}
              className="text-white/80 hover:text-white"
              aria-label="Đóng thông báo"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return { showNotify, handleFinish, NotifyComponent };
}
