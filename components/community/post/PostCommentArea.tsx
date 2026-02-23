import { isEmpty } from '@mfc/helpers/utils/common'
import { useState } from 'react'
import DetailPostPopup from './post-dialog/DetailPostPopup'
import PostCommentItem from './PostCommentItem'
import PostCommentAction from './PostCommentAction'

const PostCommentArea = (props: any) => {
  const { postData, isGroupPost } = props

  const [isShowMore, setIsShowMore] = useState<string[]>([])
  const [isShowReply, setIsShowReply] = useState<null | number>(null)
  const [modal, setModal] = useState<any>({
    open: false,
  })

  const handleOpen = () => {
    setModal({
      open: true,
      data: postData,
    })
  }

  const handleClose = () => {
    setModal({
      open: false,
    })
  }

  return (
    <div className="w-full">
      <PostCommentAction postData={postData} />
      <div className="mt-4">
        {!isEmpty(postData?.noComments) && postData?.noComments > 2 && (
          <button onClick={handleOpen}>
            <div className="text-[#6D6D6D] font-inter-700 text-14-20 cursor-pointer pb-4">Xem thêm bình luận</div>
          </button>
        )}
        <div>
          {postData?.newestComments?.length > 0 && (
            <div className="flex flex-col w-full gap-4">
              {postData.newestComments.map((comment: any) => (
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
      </div>
      {modal?.open && (
        <DetailPostPopup
          isGroupPost={isGroupPost}
          modal={modal}
          title={'Chi tiết bài viết'}
          handleClose={handleClose}
        />
      )}
    </div>
  )
}

export default PostCommentArea
