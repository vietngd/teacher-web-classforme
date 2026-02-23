import { getCommentList } from '@mfc/helpers/api/community'
import { setToast } from '@mfc/redux/slices/common'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import PostCommentCard from './PostCommentCard'
import PostReplyArea from './PostReplyArea'

type Props = {
  comment: any
  isShowMore: string[]
  isShowReply: null | number
  postData: any
  setIsShowMore: Dispatch<SetStateAction<string[]>>
  setIsShowReply: Dispatch<SetStateAction<null | number>>
}

const PostCommentItem = ({ comment, isShowMore, isShowReply, postData, setIsShowMore, setIsShowReply }: Props) => {
  const dispatch = useDispatch()

  const [commentData, setCommentData] = useState([])

  const fetCommentList = async () => {
    const params = {
      page: 0,
      size: 500,
      postId: postData?.postId,
      parentId: comment?.id,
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
    setIsShowMore([])
  }, [postData.newestComments?.[0]?.id])

  const handleAfterReply = (id: any) => {
    setIsShowReply(id)
    fetCommentList()
  }

  const onReply = () => {
    setIsShowReply(comment.id)
    fetCommentList().then(() => {
      setIsShowMore((before) => [comment.id])
    })
  }

  const onShowMore = (id: any) => {
    fetCommentList().then(() => {
      setIsShowMore((before) => [comment.id])
    })
  }

  return (
    <PostCommentCard
      comment={comment}
      isShowReply={isShowReply}
      isHideLine
      postData={postData}
      handleReply={onReply}
      handleAfterReply={handleAfterReply}
      replyAreaComponent={
        <PostReplyArea
          isShowMore={isShowMore}
          isShowReply={isShowReply}
          postData={postData}
          comment={comment}
          replies={commentData}
          onShowMore={onShowMore}
        />
      }
    />
  )
}

export default PostCommentItem
