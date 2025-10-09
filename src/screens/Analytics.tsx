const Analytics = () => {
    return (
        <section className="analytics-page">
            <div className="page-header">
                <h2>Analytics</h2>
                <p>Your productivity overview</p>
            </div>

            <div className="analytics-grid">
                <div className="analytics-card">
                    <h3>Tasks Completed</h3>
                    <canvas id="tasksChart"></canvas>
                </div>

                <div className="analytics-card">
                    <h3>Streak</h3>
                    <p>🔥 7-day streak!</p>
                </div>

                <div className="analytics-card">
                    <h3>Category Breakdown</h3>
                    <canvas id="categoryChart"></canvas>
                </div>
            </div>
        </section>

    )
}
export default Analytics