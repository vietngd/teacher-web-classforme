interface DoughnutChartProps {
  dataDoghnut: Array<any>,
}
const color = [
  "rgba(255, 88, 131, 1)",
  "rgba(4, 116, 211, 1)",
  "rgba(253, 151, 37, 1)",
  "rgba(5, 147, 65, 1)"
]

const ListClass = ({ dataDoghnut }: DoughnutChartProps) => {
  return <div className="flex flex-col gap-2">
    {dataDoghnut?.map((item: any, idx: number) => {
      return <div key={idx} className="flex gap-2 items-center">
        <div style={{backgroundColor: color[idx]}} className={`w-[6px] h-[6px] rounded`}>
        </div>
        <p className="text-12-16 md:text-16-24 flex-1">{item.name}</p>
      </div>
    })}
  </div>
}
export default ListClass;