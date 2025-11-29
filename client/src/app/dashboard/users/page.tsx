"use client"

import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDashboard } from "../context";

export default function UsersPage() {
  const { users, deleteUser } = useDashboard();

  return (
    <Card>
      <div className="p-4">
        <h3 className="font-semibold mb-3">Quản lý người dùng</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="text-left text-sm text-muted-foreground">
                <th className="pb-2">Email</th>
                <th className="pb-2">Vai trò</th>
                <th className="pb-2">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="py-3">{u.email}</td>
                  <td className="py-3">{u.role}</td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <Button variant="ghost">Chỉnh sửa</Button>
                      <Button variant="outline" onClick={() => deleteUser(u.id)}>Xóa</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  );
}
