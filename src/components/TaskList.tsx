import { recentTasks } from "../data/tasks"
import Task from "./Task"

const TaskList = () => {

    const renderTasks = () => {

        return recentTasks.map((task) => (
            <Task key={task.id} {...task} />
        ))
    }

    return (
        <div className="task-list flex flex-col gap-4">
            {renderTasks()}
        </div>
    )
}
export default TaskList