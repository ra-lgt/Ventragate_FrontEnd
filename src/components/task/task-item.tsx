import { Calendar, CheckCircle2, Circle, Edit2, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import type { Task } from "../../type/task";
import { Card } from "../ui/card";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";
import { useTaskStore } from "../../store/taskStore";
import {
  deleteTaskAPI,
  updateTaskAPI,
  updateTaskStatusAPI,
} from "../../api/task-service";
import { toastError, toastSuccess } from "../../context/toast/toast-context";
import type { GeneralApiResponse } from "../../type/common";

interface TaskItemProps {
  task: Task;
}

function TaskItem({ task }: TaskItemProps) {
  const { updateStatus, deleteTask, updateTask } = useTaskStore();

  const [loadingStates, setLoadingStates] = useState({
    saveLoading: false,
    deleteLoading: false,
    statusLoading: false,
  });

  const [isEditing, setIsEditing] = useState(false);

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const onToggleStatus = async () => {
    try {
      setLoadingStates((s) => ({ ...s, statusLoading: true }));
      const updateStatusResponse: GeneralApiResponse =
        await updateTaskStatusAPI(task.id, "completed");

      if (!updateStatusResponse?.success) {
        toastError(
          updateStatusResponse?.message || "Failed to update task status"
        );
        return;
      }
      updateStatus(task.id);
      toastSuccess("Task status updated successfully");
    } catch (err) {
      console.log(err);
      toastError("Failed to update task status");
    } finally {
      setLoadingStates((s) => ({ ...s, statusLoading: false }));
    }
  };

  const handleDeleteClick = async () => {
    console.log(task);
    try {
      setLoadingStates((s) => ({ ...s, deleteLoading: true }));
      const deleteTaskResponse: GeneralApiResponse = await deleteTaskAPI(
        task.id
      );

      if (!deleteTaskResponse?.success) {
        toastError(deleteTaskResponse?.message || "Failed to delete task");
        return;
      }
      toastSuccess("Task deleted successfully");
      deleteTask(task.id);
    } catch (err) {
      console.log(err);
      toastError("Failed to delete task");
    } finally {
      setLoadingStates((s) => ({ ...s, deleteLoading: false }));
    }
  };

  const form = useForm({
    defaultValues: {
      title: task.title,
      description: task.description || "",
      endDate: task.endDate
        ? new Date(task.endDate).toISOString().split("T")[0]
        : "",
    },
  });

  const handleSave = async (values: Task) => {
    try {
      setLoadingStates((s) => ({ ...s, saveLoading: true }));

      if (!task?.id) {
        toastError("Oops! Task id not found");
        return;
      }

      const updateTaskRes = await updateTaskAPI(task.id, values);

      if (!updateTaskRes?.success) {
        toastError(updateTaskRes?.message || "Update failed");
        return;
      }

      updateTask(task.id, updateTaskRes.data);
      toastSuccess("Task updated successfully");
      setIsEditing(false);
    } catch (error) {
      toastError("Something went wrong while saving");
    } finally {
      setLoadingStates((s) => ({ ...s, saveLoading: false }));
    }
  };

  return (
    <Card className="gap-0">
      <div className="space-y-3 px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {task.status === "completed" ? (
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            )}

            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-semibold transition-all text-start ${
                  task.status === "completed"
                    ? "line-through text-muted-foreground"
                    : "text-foreground"
                }`}
              >
                {task.title}
              </p>

              {task.description && (
                <p className="text-xs mt-1.5 text-muted-foreground text-start">
                  {task.description}
                </p>
              )}

              {task.endDate && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1.5">
                  <Calendar className="h-3 w-3" />
                  <span>Due: {formatDate(task.endDate)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-1.5 flex-shrink-0">
            <Button
              size="sm"
              variant="default"
              onClick={() => {
                if (task.status !== "completed") onToggleStatus();
              }}
              disabled={
                task.status === "completed" || loadingStates.saveLoading
              }
              className={`gap-1 h-8 text-xs ${
                task.status === "completed"
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : ""
              }`}
              title={
                task.status === "completed"
                  ? "Task already completed"
                  : "Mark as completed"
              }
            >
              <span className="hidden sm:inline text-xs">
                {task.status === "completed" ? "Done" : "Mark Complete"}
              </span>
            </Button>

            {/* Edit Dialog */}
            <AlertDialog open={isEditing} onOpenChange={setIsEditing}>
              {task?.status != "completed" && (
                <AlertDialogTrigger asChild>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit2 className="h-4 w-4" />
                    <span className="sr-only">Edit task</span>
                  </Button>
                </AlertDialogTrigger>
              )}

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Edit Task</AlertDialogTitle>
                  <AlertDialogDescription>
                    You can update the task title, description, or due date.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(handleSave)}
                    className="space-y-3 mt-2"
                  >
                    <FormField
                      control={form.control}
                      name="title"
                      rules={{ required: "Title is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Enter task title" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="Enter task description"
                              rows={3}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="endDate"
                      rules={{ required: "End date is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>End Date</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="date"
                              min={new Date().toISOString().split("T")[0]}
                            />
                          </FormControl>
                          <FormMessage className="text-start" />
                        </FormItem>
                      )}
                    />

                    <AlertDialogFooter className="pt-3">
                      <AlertDialogCancel
                        type="button"
                        onClick={() => setIsEditing(false)}
                      >
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        type="submit"
                        className="bg-[#5f5cdc]"
                        disabled={loadingStates.saveLoading}
                      >
                        {loadingStates.saveLoading ? "Saving..." : "Save"}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </form>
                </Form>
              </AlertDialogContent>
            </AlertDialog>

            <Button
              size="sm"
              variant="ghost"
              onClick={handleDeleteClick}
              disabled={loadingStates.deleteLoading}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete task</span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default TaskItem;
