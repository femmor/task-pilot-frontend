import { useTheme } from "../hooks/useTheme";

const Footer = () => {
    const { colors } = useTheme();

    return (
        <footer className="footer" style={{
            color: colors.text
        }}>Footer</footer>
    )
}
export default Footer