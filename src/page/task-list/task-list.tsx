import type { Task } from "../../type/task";
import TaskItem from "../../components/task/task-item";

function TaskList({tasks}: {tasks: Task[]}) {
    return (
        <div className="space-y-3">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                />
            ))}
        </div>
    );
}

export default TaskList