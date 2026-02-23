import CommentInfo from './CommentInfo'
import MyReactions from './MyReactions'
import PostContent from './PostContent'
import PostHeader from './PostHeader'
import ReactionsOverlay from './ReactionsOverlay'

const PopularPostItem = (props: any) => {
  const { postData } = props
  return (
    <div className="w-full bg-white p-3 rounded-lg border border-[#D1D1D1] flex flex-col gap-4">
      <PostHeader isGroupPost postData={postData} />
      <div className="flex-1">
        <PostContent postData={postData} />
      </div>
      <div className="w-full flex flex-col gap-2">
        <ReactionsOverlay reactions={postData?.reactions} />
        <div className="flex gap-2 justify-between items-center">
          <MyReactions reactions={postData?.reactions} />
          <CommentInfo
            title={`${postData?.noComments > 0 ? `Bình luận ${postData?.noComments}` : 'Chưa có bình luận'}`}
            reactions={postData?.reactions}
          />
        </div>
      </div>
    </div>
  )
}

export default PopularPostItem
