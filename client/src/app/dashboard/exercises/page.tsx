"use client"

import Dialog_Group from "@/components/dialog_group";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { handleAPI } from "@/lib/handleAPI";
import { useEffect, useState } from "react";
import { ExerciseGroup } from "@/lib/exercise.types";

export default function ExercisesPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<ExerciseGroup[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchGroups = async () => {
      setIsLoading(true);
      try {
        const res = await handleAPI.get(`/exercises/all/group`)
        setGroup(res?.data?.data)
      } catch (error: any) {
        console.error("Lỗi khi tải bài tập:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchGroups();
  }, [])
  const deleteExercise = (id: string) => {
    console.log('id:::', id)
  }

  return (
    <div>
      <Card>
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Danh sách mục bài tập</h3>
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm kiếm..." className="w-64" />
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableCaption>Danh sách các mục lớn bài tập</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">#</TableHead>
                  <TableHead className="w-[100px]">Title</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {
                  isLoading ?
                    (
                      [...Array(3)].map((_, i) => (
                        <TableRow key={i}>
                          <TableCell><Skeleton className="h-4 w-10" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-[120px]" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-10" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-[100px]" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
                        </TableRow>
                      ))
                    ) : (
                      group.map((group, index: number) => (
                        <TableRow key={group._id}>
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell className="font-medium">{group.title}</TableCell>
                          <TableCell><Badge className="bg-linear-to-tr from-sky-200 to-emerald-200" variant="secondary">{group.level}</Badge></TableCell>
                          <TableCell><Badge className="bg-linear-to-tr from-sky-200 to-emerald-200" variant="secondary">{group.category}</Badge></TableCell>
                          <TableCell><Badge className="bg-linear-to-tr from-sky-200 to-emerald-200" variant="secondary">{group.progress}</Badge></TableCell>

                          <TableCell className="">
                            <div className="flex gap-2 justify-end">
                              <Dialog_Group
                                idGroup={group._id}
                              />
                              <Button variant="outline" onClick={() => deleteExercise(group._id || "")}>Xóa</Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
              </TableBody>
              <TableFooter>
                <TableRow>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </div>
      </Card>

    </div>
  );
}
