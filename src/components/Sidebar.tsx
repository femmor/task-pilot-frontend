import { FaTimes } from "react-icons/fa";
import { BsFillGrid1X2Fill } from "react-icons/bs";
import { FaTasks } from "react-icons/fa";
import { RiPieChart2Fill } from "react-icons/ri";
import { FiSettings } from "react-icons/fi";
import { useTheme } from "../hooks/useTheme";



interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

const Sidebar = ({ isOpen = false, onClose }: SidebarProps) => {
    const { colors } = useTheme();

    return (
        <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
            <div className="flex justify-between items-center mb-4 md:hidden">
                <h2 className="text-2xl font-bold">Menu</h2>
                <button
                    className="mobile-menu-toggle"
                    onClick={onClose}
                    title="Close menu"
                >
                    <FaTimes />
                </button>
            </div>
            <nav className="space-y-2">
                <div className="flex items-center gap-2 p-3 my-8 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    <BsFillGrid1X2Fill className="inline-block mr-2" size={20} color={colors.text} /> <span>Dashboard</span>
                </div>
                <div className="flex items-center gap-2 p-3 my-8 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    <FaTasks className="inline-block mr-2" size={20} color={colors.text} /> <span>Tasks</span>
                </div>
                <div className="flex items-center gap-2 p-3 my-8 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    <RiPieChart2Fill className="inline-block mr-2" size={20} color={colors.text} /> <span>Analytics</span>
                </div>
                <div className="flex items-center gap-2 p-3 my-8 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    <FiSettings className="inline-block mr-2" size={20} color={colors.text} /> <span>Settings</span>
                </div>
            </nav>
        </aside>
    )
}
export default Sidebar