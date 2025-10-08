import { Welcome } from "../components"
import { formatDate } from "../utils/formatDate"

const Dashboard = () => {
    return (
        <>
            <Welcome />
            <span>{formatDate(new Date().toString())}</span>
        </>
    )
}
export default Dashboard