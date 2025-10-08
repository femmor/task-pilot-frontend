import { Outlet } from "react-router";
import { useTheme } from "../hooks/useTheme"

const Content = () => {
    const { colors } = useTheme();

    return (
        <div className="content" style={{
            color: colors.text
        }}>
            <Outlet />
        </div>
    )
}
export default Content