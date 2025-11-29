import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { handleAPI } from '@/lib/handleAPI'
import React, { useEffect, useState } from 'react'

type Group = {
  idGroup?: string
}
const Dialog_Group: React.FC<Group> = ({ idGroup }) => {

  const [open, setOpen] = useState(false)
  const [exercise, setExercise] = useState<any>(null);

  useEffect(() => {
    if (!open) return

    const fetchExerciseById = async () => {
      try {
        const res = await handleAPI.get(`/exercises/group/${idGroup}`)
        setExercise(res?.data?.data)
      } catch (error: any) {
        console.error("Lỗi khi tải bài tập:", error);
      }
    }
    fetchExerciseById()
  }, [open])

  console.log('exercise::::', exercise?.questions)

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <form>
          <DialogTrigger asChild>
            <Button variant="outline">Xem</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[1125px]">
            <DialogHeader>
              <DialogTitle>Danh sách bài tập</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="overflow-x-auto">
                <Table>
                  <TableCaption>Danh sách bài tập</TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">#</TableHead>
                      <TableHead className="w-[100px]">Text</TableHead>
                      <TableHead>Choices</TableHead>
                      <TableHead>AnswerIndex</TableHead>
                      <TableHead className="text-right">Hint</TableHead>
                      <TableHead className="text-right">Passage</TableHead>
                      <TableHead className="text-right">Prompt</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exercise?.questions?.length > 0 ? (
                      exercise.questions.map((q: any, index: number) => (
                        <TableRow key={q.id_q}>
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell>{q.text}</TableCell>
                          <TableCell>{q.choices.join(", ")}</TableCell>
                          <TableCell> <Badge className="bg-linear-to-tr from-sky-200 to-emerald-200" variant="secondary">{q.choices[q.answerIndex]}</Badge></TableCell>
                          <TableCell className="text-right">{q.hint || ""}</TableCell>
                          <TableCell className="text-right">{q.passage || ""}</TableCell>
                          <TableCell className="text-right">{q.prompt || ""}</TableCell>
                          <TableCell className="">
                            <div className="flex justify-end">
                              <Button variant="outline" >Xóa</Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center">
                          Không có câu hỏi nào
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                  <TableFooter>
                    <TableRow>

                    </TableRow>
                  </TableFooter>
                </Table>
              </div>
            </div>
            {/* <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter> */}
          </DialogContent>
        </form>
      </Dialog>
    </>
  )
}
export default Dialog_Group;

