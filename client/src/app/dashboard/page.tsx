"use client"

import React from "react";
import { Card } from "@/components/ui/card";
import { useDashboard } from "./context";

export default function DashboardOverviewPage() {
  const { exercises, users } = useDashboard();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="p-4">
            <div className="text-sm text-muted-foreground">Người dùng</div>
            <div className="text-2xl font-bold mt-2">{users.length}</div>
            <div className="text-xs text-muted-foreground mt-1">Tăng 5% trong tuần</div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="text-sm text-muted-foreground">Bài tập</div>
            <div className="text-2xl font-bold mt-2">{exercises.length}</div>
            <div className="text-xs text-muted-foreground mt-1">10 bài mới</div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="text-sm text-muted-foreground">Hoàn thành hôm nay</div>
            <div className="text-2xl font-bold mt-2">78</div>
            <div className="text-xs text-muted-foreground mt-1">Hiệu suất ổn định</div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="p-4 mt-4">
          <h3 className="font-semibold mb-3">Activity feed</h3>
          <ul className="space-y-3">
            <li className="text-sm">Alice completed <strong>Vocabulary - Lesson 1</strong></li>
            <li className="text-sm">Bob created a new exercise <strong>Listening practice</strong></li>
            <li className="text-sm">New user signed up: <strong>charlie@example.com</strong></li>
          </ul>
        </div>
      </Card>
    </>
  );
}