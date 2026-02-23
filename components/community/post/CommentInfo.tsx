import ChatDots from '@mfc/assests/icons/community/ChatDots.svg'

import Image from 'next/image'

const CommentInfo = (props: any) => {
  const { reactions, title } = props
  return (
    <div className="flex gap-1 items-center cursor-pointer">
      <Image src={ChatDots} alt={''} height={20} width={20} />
      <div className={`text-14-20 font-inter-500 text-black`}>{title}</div>
    </div>
  )
}
export default CommentInfo
