import ArrowElbowDownRight from '@mfc/assests/icons/community/ArrowElbowDownRight.svg'
import { getCommentList } from '@mfc/helpers/api/community'
import { setToast } from '@mfc/redux/slices/common'
import { Avatar } from '@mui/material'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import CommentInfo from './CommentInfo'
import MyReactions from './MyReactions'
import PostCommentAction from './PostCommentAction'
import ReplyHeader from './ReplyHeader'
import ListImgComments from './post-dialog/ListImgComments'
import ViewMoreContent from '@mfc/components/common/v3/ViewMoreContent'
import { detectLinkStr } from '@mfc/helpers/utils/common'

const Reply = ({ comments, isHideLine, postData }: any) => {
  const divRefs = useRef<any>([])
  const [divHeights, setDivHeights] = useState([])
  const [isShowMore, setIsShowMore] = useState<string[]>([])
  const [isShowReply, setIsShowReply] = useState<null | Number>(null)
  const [commentData, setCommentData] = useState(comments)
  const dispatch = useDispatch()

  const fetCommentList = async (parentId: string) => {
    const params = {
      page: 0,
      size: 500,
      postId: postData?.postId,
      parentId: parentId,
    }
    try {
      const response = await getCommentList(params)
      if (response && response?.data?.data?.items) {
        setCommentData(
          commentData.map((comment: any) => {
            if (comment.id === parentId) {
              return { ...comment, comments: response?.data?.data?.items }
            }
            return comment
          }),
        )
        setIsShowMore((before) => [parentId])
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

  const handleAfterReply = (id: any) => {
    setIsShowReply(id)
    fetCommentList(id)
  }

  useEffect(() => {
    setDivHeights(divRefs.current.map((ref: any) => ref?.clientHeight || 0))
  }, [isShowMore, isShowReply, commentData])

  useEffect(() => {
    setCommentData(comments)
  }, [postData])

  useEffect(() => {
    setIsShowMore([])
  }, [postData.newestComments?.[0]?.id])

  if (!commentData || commentData.length === 0) {
    return null
  }
  return (
    <div className="flex flex-col w-full gap-4">
      {commentData.map((comment: any, index: number) => {
        const commenter: any = comment?.commenter
        return (
          <div
            ref={(el) => (divRefs.current[index] = el)}
            key={index}
            className="flex relative gap-2 items-start w-full"
          >
            {!isHideLine && (
              <div
                className="absolute w-5 h-4 left-[-24px] top-0 border-l border-b border-[#D1D1D1] "
                style={{
                  borderRadius: '0px 0px  0px 50px',
                  transform: 'translateX(-1px)',
                }}
              ></div>
            )}
            {!isHideLine && (
              <div
                className="absolute h-4 left-[-24px] top-0 border-l border-b border-[#D1D1D1] "
                style={{
                  transform: 'translateX(-1px)',
                  height: `${index != commentData.length - 1 ? divHeights[index] + 16 : 0}px`,
                }}
              ></div>
            )}
            <div className="flex flex-col relative justify-center items-center">
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                }}
                alt="Travis Howard"
                src={commenter?.avatar}
              >
                {commenter?.name?.substring(0, 1)}
              </Avatar>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <div className="relative flex flex-col gap-1 py-2 px-3 rounded bg-[#F5F5F5]">
                {comment?.noChildren > 0 && (
                  <div
                    className="absolute h-[calc(100%_-_20px)] left-[-24px] top-0 border-l border-b border-[#D1D1D1] "
                    style={{
                      transform: 'translateX(-1px) translatey(36px)',
                    }}
                  ></div>
                  // ) : (
                  //   <></>
                )}
                <ReplyHeader comment={comment} />
                <div>
                  <ViewMoreContent
                    numberOfLine={3}
                    lineHeigth={20}
                    classes="!text-14-20"
                    moreTextClasses="!text-14-20"
                    elementId={`${postData?.postId}_${comment?.id}`}
                  >
                    <div
                      className="font-inter-400 text-14-20 text-black custom-content-post"
                      dangerouslySetInnerHTML={{ __html: detectLinkStr(comment?.content) }}
                    />
                  </ViewMoreContent>
                </div>
                <ListImgComments list={comment.medias || []} />
                <div className="flex justify-end">
                  <div className="flex gap-2">
                    <MyReactions reactions={comment?.reactions} />
                    {isHideLine && (
                      <button
                        onClick={() => {
                          setIsShowReply(comment.id)
                          fetCommentList(comment.id).then(() => {
                            setIsShowMore((before) => [comment.id])
                          })
                        }}
                      >
                        <CommentInfo title="Phản hồi" reactions={comment?.reactions} />
                      </button>
                    )}
                  </div>
                </div>
                {isShowReply == comment?.id && (
                  <PostCommentAction handleAfterReply={handleAfterReply} parentId={comment.id} postData={postData} />
                )}
              </div>
              {isShowMore.includes(comment.id) ? (
                <Reply isHideLine={false} comments={comment.comments} postData={postData} />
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
                      <button
                        onClick={() => {
                          fetCommentList(comment.id)
                        }}
                        className="text-14-20 font-inter-500 text-black"
                      >
                        <Image alt="" height={20} width={20} src={ArrowElbowDownRight} />
                        {` Xem ${comment.noChildren || 0} phản hồi`}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Reply
