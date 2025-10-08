import Stat from "./Stat"

interface Stat {
  label: string;
  value: number;
}

const statistics: Stat[] = [
  { label: 'Pending Tasks', value: 5 },
  { label: 'In Progress', value: 2 },
  { label: 'Completed', value: 8 },
]

const Stats = () => {
  return (
    <div className="stats flex gap-4">
      {statistics.map((stat) => (
        <Stat key={stat.label} {...stat} />
      ))}
    </div>
  )
}
export default Stats