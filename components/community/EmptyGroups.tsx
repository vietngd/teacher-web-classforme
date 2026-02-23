import Image from 'next/image'
import empty_groups from '@mfc/assests/images/empty_group.svg'
const EmptyGroups = ({ content }: any) => {
  return (
    <div className="py-[48px] h-full">
      <div className="bg-white w-full h-full flex flex-col items-center justify-center gap-2">
        <Image src={empty_groups} width={80} height={80} className="" alt="" />
        <div className="text-16-24 font-inter-400 text-[#333333]"> {content || 'Bạn chưa tham gia nhóm nào'}</div>
      </div>
    </div>
  )
}
export default EmptyGroups
