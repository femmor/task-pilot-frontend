import { FaTimes } from "react-icons/fa";
import { BsFillGrid1X2Fill } from "react-icons/bs";
import { FaTasks } from "react-icons/fa";
import { RiPieChart2Fill } from "react-icons/ri";
import { FiSettings } from "react-icons/fi";
import { NavLink } from "react-router";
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
            <nav className="space-y-1">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 mx-2 my-1 rounded-lg transition-all duration-200 cursor-pointer relative ${isActive
                            ? 'font-medium shadow-md'
                            : 'hover:bg-opacity-10 hover:bg-blue-500'
                        }`
                    }
                    style={({ isActive }) => ({
                        backgroundColor: isActive ? colors.primary : 'transparent',
                        borderLeft: isActive ? `4px solid ${colors.primary}` : '4px solid transparent',
                        paddingLeft: isActive ? '12px' : '16px',
                    })}
                >
                    {({ isActive }) => (
                        <>
                            <BsFillGrid1X2Fill className="flex-shrink-0" size={20} color={isActive ? '#ffffff' : colors.text} />
                            <span className={`font-bold ${isActive ? 'text-white' : colors.text}`}>Dashboard</span>
                        </>
                    )}
                </NavLink>
                <NavLink
                    to="/tasks"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 mx-2 my-1 rounded-lg transition-all duration-200 cursor-pointer relative ${isActive
                            ? 'font-medium shadow-md'
                            : 'hover:bg-opacity-10 hover:bg-blue-500'
                        }`
                    }
                    style={({ isActive }) => ({
                        backgroundColor: isActive ? colors.primary : 'transparent',
                        borderLeft: isActive ? `4px solid ${colors.primary}` : '4px solid transparent',
                        paddingLeft: isActive ? '12px' : '16px',
                        color: isActive ? '#ffffff' : colors.text
                    })}
                >
                    {({ isActive }) => (
                        <>
                            <FaTasks className="flex-shrink-0" size={20} color={isActive ? '#ffffff' : colors.text} />
                            <span className={`font-bold ${isActive ? 'text-white' : colors.text}`}>Tasks</span>
                        </>
                    )}
                </NavLink>
                <NavLink
                    to="/analytics"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 mx-2 my-1 rounded-lg transition-all duration-200 cursor-pointer relative ${isActive
                            ? 'font-medium shadow-md'
                            : 'hover:bg-opacity-10 hover:bg-blue-500'
                        }`
                    }
                    style={({ isActive }) => ({
                        backgroundColor: isActive ? colors.primary : 'transparent',
                        borderLeft: isActive ? `4px solid ${colors.primary}` : '4px solid transparent',
                        paddingLeft: isActive ? '12px' : '16px',
                        color: isActive ? '#ffffff' : colors.text
                    })}
                >
                    {({ isActive }) => (
                        <>
                            <RiPieChart2Fill className="flex-shrink-0" size={20} color={isActive ? '#ffffff' : colors.text} />
                            <span className={`font-bold ${isActive ? 'text-white' : colors.text}`}>Analytics</span>
                        </>
                    )}
                </NavLink>
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 mx-2 my-1 rounded-lg transition-all duration-200 cursor-pointer relative ${isActive
                            ? 'font-medium shadow-md'
                            : 'hover:bg-opacity-10 hover:bg-blue-500'
                        }`
                    }
                    style={({ isActive }) => ({
                        backgroundColor: isActive ? colors.primary : 'transparent',
                        borderLeft: isActive ? `4px solid ${colors.primary}` : '4px solid transparent',
                        paddingLeft: isActive ? '12px' : '16px',
                        color: isActive ? '#ffffff' : colors.text
                    })}
                >
                    {({ isActive }) => (
                        <>
                            <FiSettings className="flex-shrink-0" size={20} color={isActive ? '#ffffff' : colors.text} />
                            <span className={`font-bold ${isActive ? 'text-white' : colors.text}`}>Settings</span>
                        </>
                    )}
                </NavLink>
            </nav>
        </aside>
    )
}
export default Sidebar