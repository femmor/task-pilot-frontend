import { FaMoon, FaSun, FaBars } from "react-icons/fa";
import { useTheme } from "../hooks/useTheme";
import { CiSearch } from "react-icons/ci";

interface HeaderProps {
    onMenuToggle: () => void;
}

const Header = ({ onMenuToggle }: HeaderProps) => {
    const { colors, toggleTheme, isDarkMode } = useTheme();

    return (
        <nav className="navbar navbar-sticky">
            <div className="px-4 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-4">
                        <button
                            className="mobile-menu-toggle"
                            onClick={onMenuToggle}
                            title="Toggle menu"
                            aria-label="Toggle navigation menu"
                        >
                            <FaBars />
                        </button>
                        <h1 className="text-xl font-bold mb-0" style={{ color: colors.text }}>
                            Task Pilot
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <CiSearch
                            size={24}
                            color={colors.textMuted}
                            className="cursor-pointer"
                        />
                        <div className="w-8 h-8 rounded-full overflow-hidden cursor-pointer" title="User Profile">
                            <img src="https://i.pravatar.cc/150?img=3" alt="User Avatar" />
                        </div>
                        <button
                            className="btn btn-ghost btn-sm"
                            onClick={toggleTheme}
                            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
                        >
                            {isDarkMode ? <FaSun
                                size={20}
                                color={colors.warning}
                            /> : <FaMoon
                                size={20}
                                color={colors.textMuted}
                            />}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Header