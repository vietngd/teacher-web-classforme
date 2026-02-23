import PostCommentItem from '../PostCommentItem'
import { useState } from 'react'

const PostCommentListPopup = (props: any) => {
  const { postData, commentList } = props
  const [isShowMore, setIsShowMore] = useState<string[]>([])
  const [isShowReply, setIsShowReply] = useState<null | number>(null)

  return (
    <div className="w-full">
      {commentList?.length > 0 && (
        <div className="flex flex-col w-full gap-4">
          {commentList.map((comment: any) => (
            <PostCommentItem
              key={comment.id}
              isShowMore={isShowMore}
              isShowReply={isShowReply}
              setIsShowMore={setIsShowMore}
              setIsShowReply={setIsShowReply}
              comment={comment}
              postData={postData}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default PostCommentListPopup
