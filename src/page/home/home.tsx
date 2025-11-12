import { Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import { useEffect, useState } from "react";
import type {  TaskStatus } from "../../type/task";
import TaskFilters from "../../components/task/task-filters";
import TaskList from "../task-list/task-list";
import { useTaskStore } from "../../store/taskStore";
import { useNavigate } from "react-router-dom";
import SearchBar from "../../components/task/search-bar";
import { getAllTasks } from "../../api/task-service";
import { Skeleton } from "../../components/ui/skeleton";

function Home() {
  const { tasks, setTasks } = useTaskStore();
  const [filter, setFilter] = useState<TaskStatus | "all">("all");
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    navigate("/add-task");
  };
  const filteredTasks = tasks.filter((task) => {
    const statusMatch = filter === "all" || task.status === filter;
    const searchMatch =
      searchQuery === "" ||
      (task.title?.toLowerCase?.().includes(searchQuery.toLowerCase()) ??
        false) ||
      (task.description?.toLowerCase?.().includes(searchQuery.toLowerCase()) ??
        false);
    return statusMatch && searchMatch;
  });
  const fetchAllRecords = async () => {
    try {
      setLoading(true);
      const response = await getAllTasks();
      if (response?.success) {
        const formatted = Array.isArray(response?.data) && response?.data?.map((task: any) => ({
          ...task,
          id: task._id,
        }));
        setTasks(Array.isArray(formatted) ? formatted : []);
      } else {
      }
      console.log("Tasks fetched:", response.data);
    } catch (error: any) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchAllRecords();
  }, []);

  return (
    <main className="min-h-screen from-background via-background to-secondary/5">
      <div className="container mx-auto max-w-3xl px-4 py-12">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div className="space-y-2 text-start">
            <h1 className="text-4xl font-bold text-balance text-foreground">
              Task Manager
            </h1>
            <p className="text-lg text-muted-foreground">
              Stay organized and productive with your personal task list
            </p>
          </div>
          <Button
            className="gap-2 whitespace-nowrap bg-[#5f5cdc]"
            onClick={handleClick}
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Task</span>
          </Button>
        </div>
        <div className="mb-6 space-y-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TaskFilters currentFilter={filter} onFilterChange={setFilter} />
            <div className="text-sm font-medium text-muted-foreground">
              {filteredTasks.length}{" "}
              {filteredTasks.length === 1 ? "task" : "tasks"}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
        {loading ? (
          Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-[150px]  rounded-md" />
          ))
        ) : (
          <TaskList tasks={filteredTasks} />
        )}
        </div>

        {filteredTasks.length === 0 && (
          <div className="rounded-lg border border-dashed border-border bg-secondary/30 px-6 py-12 text-center">
            <p className="mb-6 text-lg text-muted-foreground">
              No tasks yet. Create one to get started!
            </p>
            <Button className="gap-2 bg-[#5f5cdc]" onClick={handleClick}>
              <Plus className="h-4 w-4" />
              Create First Task
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Home;
