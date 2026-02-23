import Clock from '@mfc/assests/icons/community/ic_clock.svg'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import Image from 'next/image'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore' // Thêm plugin này

import 'dayjs/locale/vi' // Import Vietnamese locale

dayjs.extend(relativeTime)
dayjs.extend(isSameOrBefore) // Sử dụng plugin
dayjs.locale('vi')

interface Props {
  createdTime: Date,
  hiddenIcon?: boolean
}

function convertToRelativeTime(createdAt: Date): string {
  const now = dayjs()
  const created = dayjs(createdAt)
  // Kiểm tra nếu ngày tạo là hơn 7 ngày trước so với ngày hiện tại
  if (created.isSameOrBefore(now.subtract(7, 'day'))) {
    return created.format('DD/MM/YYYY')
  } else {
    return `${created.fromNow(true)} trước`
  }
}

const CreatedTime = ({ createdTime, hiddenIcon }: Props) => {
  return (
    <div className="flex gap-1 items-center">
      {!hiddenIcon && <Image src={Clock} width={16} height={16} alt="" />}
      {createdTime && (
        <div className="font-inter-400 text-12-16 text-[#888888]">{convertToRelativeTime(createdTime)}</div>
      )}
    </div>
  )
}

export default CreatedTime
