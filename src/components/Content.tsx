import { useTheme } from "../hooks/useTheme"

const Content = () => {
    const { colors } = useTheme();

    return (
        <div className="content" style={{
            color: colors.text
        }}>Content</div>
    )
}
export default Content