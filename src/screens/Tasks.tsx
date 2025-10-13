import { Card } from "../components"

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
                    <Card className="task-column-card">
                        <h3 className="mb-4">To Do</h3>
                        <div className="kanban-column-items">
                            <Card>Design new feature</Card>
                            <Card>Write unit tests</Card>
                            <Card>Fix login bug</Card>
                            <Card>Update documentation</Card>
                            <Card>Plan sprint tasks</Card>
                            <Card>Review pull requests</Card>
                            <Card>Set up staging environment</Card>
                            <Card>Conduct user interviews</Card>
                        </div>
                    </Card>
                </div>
                <div className="kanban-column">
                    <h3>In Progress</h3>
                    <div className="kanban-column-items">
                        <Card>Update client files</Card>
                        <Card>Implement authentication</Card>
                        <Card>Set up CI/CD pipeline</Card>
                        <Card>Refactor codebase</Card>
                        <Card>Improve UI/UX design</Card>
                        <Card>Conduct code reviews</Card>
                        <Card>Research new technologies</Card>
                        <Card>Prepare project roadmap</Card>
                    </div>
                </div>
                <div className="kanban-column">
                    <h3>Completed</h3>
                    <div className="kanban-column-items">
                        <Card>Deploy to production</Card>
                        <Card>Fix critical bugs</Card>
                        <Card>Conduct team meeting</Card>
                        <Card>Analyze user feedback</Card>
                        <Card>Optimize performance</Card>
                        <Card>Update dependencies</Card>
                        <Card>Backup database</Card>
                        <Card>Train new team members</Card>
                    </div>
                </div>
            </div>
        </section>

    )
}
export default Tasks