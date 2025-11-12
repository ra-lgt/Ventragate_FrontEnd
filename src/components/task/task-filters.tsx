import type { TaskStatus } from "../../lib/type";
import { Button } from "../ui/button";
interface TaskFiltersProps {
  currentFilter: TaskStatus | "all"
  onFilterChange: (filter: TaskStatus | "all") => void
}
function TaskFilters({ currentFilter, onFilterChange }: TaskFiltersProps) {
    const filters: { label: string; value: TaskStatus | "all" }[] = [
        { label: "All", value: "all" },
        { label: "Pending", value: "pending" },
        { label: "Completed", value: "completed" },
    ]
    return (
        <div className="flex gap-2">
            {filters.map((filter) => (
                <Button
                    key={filter.value}
                    size="sm"
                    className="rounded-full"
                    variant={currentFilter === filter.value ? "default" : "outline"}
                    onClick={() => onFilterChange(filter.value)}
                >
                    {filter.label}
                </Button>
            ))}
        </div>
    )
}
export default TaskFilters;