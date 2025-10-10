const Tasks = () => {
    return (
        <section className="tasks-page">
            <div className="page-header">
                <h2>Tasks</h2>
                <div className="task-controls">
                    <input type="text" placeholder="Search tasks..." className="task-search" />
                    <select className="task-filter">
                        <option>All</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                    <button className="btn btn-primary btn-lg">+ Add Task</button>
                </div>
            </div>

            <div className="kanban-board">
                <div className="kanban-column">
                    <h3>To Do</h3>
                    <div className="task-card">Design new homepage</div>
                </div>
                <div className="kanban-column">
                    <h3>In Progress</h3>
                    <div className="task-card">Update client files</div>
                </div>
                <div className="kanban-column">
                    <h3>Completed</h3>
                    <div className="task-card">Prepare meeting slides</div>
                </div>
            </div>
        </section>

    )
}
export default Tasks