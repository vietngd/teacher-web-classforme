import { Avatar } from '@mui/material'
import CommentInfo from './CommentInfo'
import MyReactions from './MyReactions'
import PostCommentAction from './PostCommentAction'
import ReplyHeader from './ReplyHeader'
import ListImgComments from './post-dialog/ListImgComments'
import ViewMoreContent from '@mfc/components/common/v3/ViewMoreContent'
import { detectLinkStr } from '@mfc/helpers/utils/common'

type Props = {
  comment: any
  isShowReply: null | number
  isHideLine: boolean
  postData: any
  replyAreaComponent?: any
  lineHeight?: number
  handleReply?: any
  handleAfterReply?: any
}

const PostCommentCard = ({
  comment,
  isShowReply,
  isHideLine,
  postData,
  replyAreaComponent,
  lineHeight,
  handleReply,
  handleAfterReply,
}: Props) => {
  return (
    <div className="flex relative gap-2 items-start w-full">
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
            height: `${lineHeight}px`,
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
          src={comment?.commenter?.avatar}
        >
          {comment?.commenter?.name?.substring(0, 1)}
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
              {!!handleReply && (
                <button onClick={handleReply}>
                  <CommentInfo title="Phản hồi" reactions={comment?.reactions} />
                </button>
              )}
            </div>
          </div>
          {isShowReply == comment?.id && (
            <PostCommentAction handleAfterReply={handleAfterReply} parentId={comment.id} postData={postData} />
          )}
        </div>
        {!!replyAreaComponent && replyAreaComponent}
      </div>
    </div>
  )
}

export default PostCommentCard
