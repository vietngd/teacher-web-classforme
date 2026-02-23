import { useState } from 'react'
import PostCommentList from '../PostCommentList'
import PostContent from '../PostContent'
import PostHeader from '../PostHeader'
import postJson from '../../../../public/post.json'

import CommentInfo from '../CommentInfo'
import MyReactions from '../MyReactions'
import ReactionsOverlay from '../ReactionsOverlay'
import PostDialog from './PostDialog'
import PostReactionsInfo from '../PostReactionsInfo'
import PostCommentAction from '../PostCommentAction'
import { Avatar } from '@mui/material'
import Image from 'next/image'
import ImgBlue from '@mfc/assests/icons/community/ic_img_blue.svg'
import FileText from '@mfc/assests/icons/community/ic_FileText.svg'

const EditDetailPostPopup = ({ modal, handleClose, title }: any) => {
  const [postList, setPostList] = useState<any[]>(postJson)
  const postData = postList[0]
  return (
    <PostDialog open={modal?.open} handleClose={handleClose} title={title}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col max-h-[600px] overflow-y-auto gap-4 pr-2">
          <PostHeader isGroupPost={false} postData={postData} />
          <div className="flex flex-col gap-3">
            <PostContent postData={postData} />
          </div>
        </div>
        <div className="w-full h-[1px] bg-[#F5F5F5]"></div>
        <div className="flex justify-between items-start gap-4">
          <div className="flex items-center gap-8">
            <button className="flex items-center gap-1">
              <Image alt="12" height={24} width={24} src={ImgBlue} />
              <span className="text-[#4D67FF] font-inter-500 text-14-20">Hình ảnh/Video</span>
            </button>
            <button className="flex items-center gap-1">
              <Image alt="" height={24} width={24} src={FileText} />
              <span className="text-[#4D67FF] font-inter-500 text-14-20">File</span>
            </button>
          </div>
          <button className="h-9 bg-[#FD7D9E] text-white font-inter-500 text-14-20 rounded px-6">Đăng bài</button>
        </div>
      </div>
    </PostDialog>
  )
}

export default EditDetailPostPopup
