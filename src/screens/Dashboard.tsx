import { Stats, Welcome } from "../components"
import { formatDate } from "../utils/formatDate"

const Dashboard = () => {
    return (
        <>
            <div className="welcome-container">
                <Welcome />
                <span>{formatDate(new Date().toString())}</span>
            </div>
            <div className="stats-container my-8">
                <Stats />
            </div>
        </>
    )
}
export default Dashboard