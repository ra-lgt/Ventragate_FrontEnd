import { ArrowLeft } from "lucide-react"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Textarea } from "../../components/ui/textarea"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    FormDescription,
} from "../../components/ui/form";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import type { Task } from "../../type/task";
import { useTaskStore } from "../../store/taskStore";
import { addTaskAPI } from "../../api/task-service";
import { useState } from "react";
import { Spinner } from "../../components/ui/spinner";
import type { GeneralApiResponse } from "../../type/common";
import { toastError, toastSuccess } from "../../context/toast/toast-context";
function AddTask() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const { addTask } = useTaskStore();
    const form = useForm<Task>({
        defaultValues: {
            title: "",
            description: "",
            endDate: "",
        },
        mode: "onChange",
        reValidateMode: "onChange",
    });
    const onSubmit = async (values: Task) => {
      try{
        setIsLoading(true);
        const saveTask:GeneralApiResponse=await addTaskAPI(values);
        if(!saveTask?.success){
            return toastError(saveTask?.message);
        }
        addTask(saveTask?.data as Task);
        toastSuccess(saveTask?.message || "Task added successfully");
        form.reset();
      }
      finally{
        setIsLoading(false);
      }
    };
    return (
        <main>
            <div className="container mx-auto max-w-2xl px-4 py-12">
                <div className=" w-full">
                    <Button variant="ghost" className="mb-8 gap-2 text-muted-foreground hover:text-foreground" onClick={() => navigate("/")}>
                        <ArrowLeft className="h-4 w-4" />
                        Back to Tasks
                    </Button>
                </div>

                <div className="mb-8 space-y-2">
                    <h1 className="text-3xl font-bold text-foreground">Create New Task</h1>
                    <p className="text-muted-foreground">Add a new task with details and deadline</p>
                </div>

                <div className="rounded-lg bg-card p-6 shadow-sm">
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-6"
                        >
                            <FormField
                                control={form.control}
                                name="title"
                                rules={{ required: "Task name is required" }}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Task Name <span className="text-destructive">*</span></FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder="Enter task name" maxLength={100} />
                                        </FormControl>
                                        <FormDescription className="text-start">0/100 characters</FormDescription>
                                        <FormMessage className="text-start" />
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
                                            <Textarea {...field} placeholder="Enter description (optional)" maxLength={500} rows={4} />
                                        </FormControl>
                                        <FormDescription className="text-start">0/500 characters</FormDescription>
                                        <FormMessage className="text-start" />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="endDate"
                                rules={{ required: "Due date is required" }}
                                render={({ field }) => (
                                    <FormItem>
                                        
                                        <FormLabel>Due Date <span className="text-destructive">*</span></FormLabel>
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
                            <div className="flex gap-3 pt-4">
                                <Button type="submit" className="flex-1 bg-[#5f5cdc]" disabled={isLoading}>
                                    {isLoading ? (
                                        <div className="flex items-center gap-2">
                                            <Spinner className="h-4 w-4" /> Adding Task...
                                        </div>
                                    ) : (
                                        "Add Task"
                                    )}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex-1 bg-transparent"
                                    onClick={() => navigate("/")}
                                    disabled={isLoading}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </Form>
                </div>
            </div>
        </main>
    )
}

export default AddTask;
