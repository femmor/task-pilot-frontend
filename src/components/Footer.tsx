import { useTheme } from "../hooks/useTheme";

const Footer = () => {
    const { colors } = useTheme();

    return (
        <footer className="footer flex justify-between items-center" style={{
            color: colors.text
        }}>
            <p>&copy; {new Date().getFullYear()} TaskPilot. All rights reserved.</p>
            <p>Built with ❤️ by Egomson Emmanuel.</p>
        </footer>
    )
}
export default Footer