import { useEffect, useState } from 'react'
import PostContent from '../PostContent'
import PostHeader from '../PostHeader'

import { useAppSelector } from '@mfc/redux/hooks'
import { setPostIdUpdate } from '@mfc/redux/slices/community'
import { useDispatch } from 'react-redux'
import CommentInfo from '../CommentInfo'
import MyReactions from '../MyReactions'
import PostCommentAction from '../PostCommentAction'
import ReactionsOverlay from '../ReactionsOverlay'
import PostDialog from './PostDialog'
import { getCommentList } from '@mfc/helpers/api/community'
import { setToast } from '@mfc/redux/slices/common'
import PostCommentListPopup from './PostCommentListPopup'

const DetailPostPopup = ({ modal, handleClose, title, isGroupPost }: any) => {
  const dispatch = useDispatch()
  const { postDetail, postIdUpdate } = useAppSelector((state) => state.community)
  const [commentData, setCommentData] = useState<any[]>([])

  const fetCommentList = async (postId: string) => {
    const params = {
      page: 0,
      size: 500,
      postId: postId,
    }
    try {
      const response = await getCommentList(params)
      if (response?.data?.data?.items) {
        setCommentData(response?.data?.data?.items)
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || 'Có lỗi xảy ra',
          type: 'error',
          show: true,
        }),
      )
    }
  }

  useEffect(() => {
    dispatch(setPostIdUpdate(isGroupPost ? modal?.data?.postId : modal?.data?.contextId))
  }, [])

  useEffect(() => {
    if (postIdUpdate) {
      fetCommentList(postIdUpdate)
    }
  }, [postIdUpdate])

  return (
    <PostDialog open={modal?.open} handleClose={handleClose} title={title}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col max-h-[600px] overflow-y-auto gap-4 pr-2">
          <PostHeader hiddenAction isGroupPost={isGroupPost} postData={postDetail} />
          <div className="flex flex-col gap-3">
            <PostContent postData={postDetail} />
            <div className="w-full">
              <div className="flex w-full justify-between">
                <ReactionsOverlay reactions={postDetail?.reactions} />
                <div className="flex gap-2">
                  <MyReactions reactions={postDetail?.reactions} />
                  <CommentInfo
                    title={postDetail?.noComments > 0 ? `Bình luận ${postDetail?.noComments}` : 'Chưa có bình luận'}
                    reactions={postDetail?.reactions}
                  />
                </div>
              </div>
            </div>
          </div>
          <PostCommentListPopup postData={postDetail} commentList={commentData} />
        </div>
        <div className="flex justify-center items-start gap-4">
          <PostCommentAction minRows={1} postData={postDetail} />
        </div>
      </div>
    </PostDialog>
  )
}

export default DetailPostPopup
