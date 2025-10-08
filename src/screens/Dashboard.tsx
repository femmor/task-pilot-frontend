import { Stats, Welcome } from "../components"
import { formatDate } from "../utils/formatDate"
import { RiAddCircleLine } from "react-icons/ri";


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
            <div className="add-task-container">
                <button className="btn btn-primary btn-lg">
                    <RiAddCircleLine style={{ marginRight: '0.3rem' }} size={20} /> Add New Task</button>
            </div>
        </>
    )
}
export default Dashboard