import ArrowElbowDownRight from '@mfc/assests/icons/community/ArrowElbowDownRight.svg'
import PostCommentCard from './PostCommentCard'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

type Props = {
  isShowMore: string[]
  isShowReply: null | number
  postData: any
  comment: any
  replies: any
  onShowMore: any
}

const PostReplyArea = ({ isShowMore, isShowReply, postData, comment, replies, onShowMore }: Props) => {
  const divRefs = useRef<any>([])
  const [divHeights, setDivHeights] = useState([])

  useEffect(() => {
    setDivHeights(divRefs.current.map((ref: any) => ref?.clientHeight || 0))
  }, [isShowMore, isShowReply, replies])

  return (
    <>
      {isShowMore.includes(comment?.id) ? (
        replies?.map((reply: any, index: number) => (
          <div ref={(el) => (divRefs.current[index] = el)} key={reply.id}>
            <PostCommentCard
              lineHeight={index != replies.length - 1 ? divHeights[index] + 16 : 0}
              isHideLine={false}
              comment={reply}
              postData={postData}
              isShowReply={null}
            />
          </div>
        ))
      ) : (
        <>
          {comment.noChildren > 0 && (
            <div className="w-full relative flex justify-start">
              <div
                className="absolute w-5 h-4 left-[-24px] top-0 border-l border-b border-[#D1D1D1] "
                style={{
                  borderRadius: '0px 0px  0px 50px',
                  transform: 'translateX(-1px) translateY(-3px)',
                }}
              ></div>
              <button onClick={onShowMore} className="text-14-20 font-inter-500 text-black">
                <Image alt="" height={20} width={20} src={ArrowElbowDownRight} />
                {` Xem ${comment.noChildren || 0} phản hồi`}
              </button>
            </div>
          )}
        </>
      )}
    </>
  )
}

export default PostReplyArea
