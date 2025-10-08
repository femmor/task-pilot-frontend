import type { TaskType } from "../data/tasks"

const Task = ({ id, title, dueDate, status, category }: TaskType) => {
    return (
        <div key={id} className="card task-card flex justify-between items-center p-4">
            <div className="task-info flex gap-4">
                <div className="task-checkbox">
                    <label htmlFor={`task-${id}`} className="sr-only">Select Task</label>
                    <input type="checkbox" id={`task-${id}`} />
                </div>
                <div>
                    <h3 className="task-title">{title}</h3>
                    <small className="task-meta">
                        <span className="task-due-date">Due: {new Date(dueDate).toLocaleDateString()}</span>
                        <span className={`task-status ${status.toLowerCase()}`}>{status}</span>
                    </small>
                </div>
            </div>
            <div className="task-category">
                <p>{category.charAt(0).toUpperCase() + category.slice(1)}</p>
            </div>
        </div>
    )
}
export default Task