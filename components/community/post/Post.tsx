import { useRef } from 'react'
import PostContent from './PostContent'
import PostHeader from './PostHeader'
import PostReactionsInfo from './PostReactionsInfo'
import PostCommentArea from './PostCommentArea'

const Post = (props: any) => {
  const { postData, isGroupPost, hiddenAction } = props
  const ref: any = useRef(null)

  return (
    <div className="w-full bg-white p-4 rounded flex flex-col gap-4">
      <PostHeader hiddenAction={hiddenAction} isGroupPost={isGroupPost} postData={postData} />
      <div className="flex flex-col relative gap-3">
        <div ref={ref}>
          <PostContent postData={postData} isGroupPost={isGroupPost} />
        </div>
        <PostReactionsInfo postData={postData} />
      </div>
      {/* <PostCommentAction postData={postData} />
      <PostCommentList isGroupPost={isGroupPost} postData={postData} /> */}
      <PostCommentArea isGroupPost={isGroupPost} postData={postData} />
    </div>
  )
}

export default Post
