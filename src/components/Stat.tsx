import { useTheme } from "../hooks/useTheme";

const Stat = ({ label, value }: { label: string; value: number }) => {
    const { colors } = useTheme();

    return (
        <div className="card stat-card p-4 flex flex-col">
            <span className="label mb-2 text-xl font-stretch-normal" style={{
                color: label === 'Completed' ? colors.success : label === 'In Progress' ? colors.warning : colors.danger
            }}>{label}</span>
            <span className="value text-4xl font-bold">{value}</span>
        </div>
    )
}
export default Stat