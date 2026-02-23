import CreatedTime from './CreatedTime'
// import MyReactions from './MyReactions'
import ReactionsOverlay from './ReactionsOverlay'

const ReplyHeader = ({ comment }: any) => {
  return (
    <div className="w-full flex justify-between items-center">
      <div className="flex gap-2 items-center">
        <div className="text-14-20 font-inter-700 text-black">{comment?.commenter?.name}</div>
        <CreatedTime createdTime={comment?.createdAt} />
      </div>
      <ReactionsOverlay reactions={comment?.noReactions} />
    </div>
  )
}
export default ReplyHeader
