import { useEffect, useState } from 'react'
import PostHeader from '../PostHeader'

import ViewMoreContent from '@mfc/components/common/v3/ViewMoreContent'
import { getCommentList } from '@mfc/helpers/api/community'
import { detectLinkStr, isEmpty } from '@mfc/helpers/utils/common'
import { useAppSelector } from '@mfc/redux/hooks'
import { setToast } from '@mfc/redux/slices/common'
import { setPostIdUpdate } from '@mfc/redux/slices/community'
import { useDispatch } from 'react-redux'
import CommentInfo from '../CommentInfo'
import MyReactions from '../MyReactions'
import PostCommentAction from '../PostCommentAction'
import ReactionsOverlay from '../ReactionsOverlay'
import ListImgPostPreview from './ListImgPostPreview'
import PostCommentListPopup from './PostCommentListPopup'
import PostDialogScreen from './PostDialogScreen'

const DetailPostPopupFullScreen = ({ modal, handleClose, title, isGroupPost }: any) => {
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
    if (modal?.open) {
      fetCommentList(modal?.data?.postId)
      dispatch(setPostIdUpdate(modal?.data?.postId))
    }
  }, [modal.open])

  useEffect(() => {
    if (postIdUpdate && modal?.open) {
      fetCommentList(postIdUpdate)
    }
  }, [postIdUpdate])

  return (
    <PostDialogScreen open={modal?.open} handleClose={handleClose} title={title}>
      <div className="flex items-stretch h-full gap-2">
        <div className="bg-black flex-1 py-4 px-12">
          {/* {!isEmpty(postDetail.postMedias) && postDetail.postId == modal?.data?.postId && (
            <ListImgPostPreview itemId={modal.itemId} list={postDetail.postMedias || []} />
          )} */}
        </div>
        <div className="flex flex-col max-w-[484px] min-w-[484px] overflow-y-auto gap-4 p-4">
          <PostHeader hiddenAction isGroupPost={isGroupPost} postData={postDetail} />
          <div>
            <ViewMoreContent
              numberOfLine={3}
              lineHeigth={20}
              classes="!text-14-20"
              moreTextClasses="!text-14-20"
              elementId={postDetail?.postId}
            >
              <div
                className="font-inter-400 text-14-20 text-black custom-content-post"
                dangerouslySetInnerHTML={{ __html: detectLinkStr(postDetail?.content) }}
              />
            </ViewMoreContent>
          </div>
          <div className="flex flex-col gap-3">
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
          <div className="max-h-[500px] overflow-y-auto">
            <PostCommentListPopup postData={postDetail} commentList={commentData} />
          </div>
          <div className="flex justify-center items-start gap-4">
            <PostCommentAction minRows={1} postData={postDetail} />
          </div>
        </div>
      </div>
    </PostDialogScreen>
  )
}

export default DetailPostPopupFullScreen
