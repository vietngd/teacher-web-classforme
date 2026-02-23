import { memes } from '@mfc/helpers/constants/community'
import { isEmpty } from '@mfc/helpers/utils/common'
import Image from 'next/image'

const MyReactions = (props: any) => {
  const { reactions } = props
  const myReaction = reactions?.myReaction ? memes?.find((el) => el.id == reactions?.myReaction) : null
  if (isEmpty(myReaction)) {
    return (
      <div className="flex gap-1 items-center cursor-pointer">
        <div className="text-14-20 font-inter-500 cursor-pointer">Thích</div>
      </div>
    )
  }

  return (
    <div className="flex gap-1 items-center cursor-pointer">
      <Image src={myReaction?.icon} alt={myReaction?.name || ''} title={myReaction?.name} height={16} width={16} />
      <div className={`text-14-20 font-inter-500 text-[${myReaction?.color}]`}>{myReaction?.name}</div>
    </div>
  )
}
export default MyReactions
