import { Calendar, CheckCircle2, Circle, Edit2, Trash2, Check } from "lucide-react";
import { Button } from "../ui/button";
import type { Task } from "../../lib/type";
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

interface TaskItemProps {
    task: Task;
}

function TaskItem({ task }: TaskItemProps) {
    const { tasks, toggleStatus } = useTaskStore();
    const [isLoading, setIsLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const formatDate = (date: Date | undefined) => {
        if (!date) return null;
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    const onToggleStatus = (id: string) => {
        toggleStatus(id);
    };

    const handleDeleteClick = () => {
        console.log("Delete task:", task.id);
    };

    const handleEditClick = () => {
        setIsEditing(true);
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
    const handleSave = (values: any) => {
        console.log("Save task:", task.id, values);
    };

    return (
        <>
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
                                    className={`text-sm font-semibold transition-all text-start ${task.status === "completed"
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
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1.5 ">
                                        <Calendar className="h-3 w-3" />
                                        <span>Due: {formatDate(task.endDate)}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-1.5 flex-shrink-0">
                            <Button
                                size="sm"
                                variant={"default"}
                                onClick={() => {
                                    if (task.status !== "completed") onToggleStatus(task.id);
                                }}
                                disabled={isLoading}
                                className={`gap-1 h-8 text-xs ${task.status === "completed"
                                    ? "bg-green-600 text-white hover:bg-green-700"
                                    : "default"
                                    }`}
                                title={
                                    task.status === "completed"
                                        ? "Task already completed"
                                        : "Mark as completed"
                                }
                            >
                                <span className="hidden sm:inline text-xs">
                                    {task.status === "completed" ? "Done" : "Mark as Complete"}
                                </span>
                            </Button>

                            <AlertDialog open={isEditing} onOpenChange={setIsEditing}>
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
                                                <AlertDialogAction type="submit" className="bg-[#5f5cdc]">
                                                    {isLoading ? "Saving..." : "Save"}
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
                                disabled={isLoading}
                                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete task</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>
        </>
    );
}

export default TaskItem;
