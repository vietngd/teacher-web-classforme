import Emoji from '@mfc/assests/icons/community/ic_emoj.svg'
import FileComment from '@mfc/assests/icons/community/ic_file_commnent.svg'
import { postComment, useHandleUploadAssignmentCommunity } from '@mfc/helpers/api/community'
import { validateFileSizeCommunity } from '@mfc/helpers/constants/community'
import { isEmpty } from '@mfc/helpers/utils/common'
import { setToast } from '@mfc/redux/slices/common'
import { setPostIdUpdate } from '@mfc/redux/slices/community'
import clsx from 'clsx'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import Editor from './Editor'
import { ContentProps } from './post-dialog/CreatedPostPopup'
import ListImgComments from './post-dialog/ListImgComments'
import EmojiChat from '@mfc/components/emoji-chat/EmojiChat'

const PostCommentAction = (props: any) => {
  const [requestUploadFile] = useHandleUploadAssignmentCommunity()
  const { postData, minRows, parentId, handleAfterReply } = props

  const imageInputRef = useRef<HTMLInputElement>(null)
  const dispatch = useDispatch()

  const [postContent, setPostContent] = useState<ContentProps>({
    medias: [],
  })

  const handleChangeContent = (content: string) => {
    setPostContent((before: any) => ({
      ...before,
      content: content,
    }))
  }
  const onEmojiClick = (icon: any) => {
    let contentText = postContent.content || ''
    const lastHtmlTagIndex = contentText?.length - 4
    const lastContentTag = contentText.substring(lastHtmlTagIndex, contentText?.length)
    const newText = contentText.substring(0, lastHtmlTagIndex) + icon + lastContentTag
    setPostContent((before: any) => ({
      ...before,
      content: newText,
    }))
  }
  const triggerInput = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current) {
      ref.current.click()
    }
  }

  const handleUploadFile = async (event: React.ChangeEvent<HTMLInputElement>, type: 'IMAGE' | 'FILE' | 'VIDEO') => {
    const files = event.target.files ? Array.from(event.target.files) : []
    if (!files.length) return
    if (files.length > 4) {
      return
    }
    const messages = files.map((file) => validateFileSizeCommunity(file)).filter((message) => message)
    if (messages.length) {
      dispatch(
        setToast({
          show: true,
          message: messages.join(', '),
        }),
      )
    } else {
      try {
        const newFiles = await requestUploadFile(files as any[])
        const { files: uploadedFiles, images, videos } = newFiles

        const newMedias = [
          ...(images?.map((image: any) => ({ ...image, type: 'IMAGE' })) || []),
          ...(uploadedFiles?.map((file: any) => ({ ...file, type: 'FILE' })) || []),
          ...(videos?.map((video: any) => ({ ...video, type: 'VIDEO' })) || []),
        ]

        setPostContent((before: any) => ({
          ...before,
          medias: [...before?.medias, ...newMedias],
        }))
      } catch (error: any) {
        dispatch(
          setToast({
            message: error?.data?.message || 'Có lỗi xảy ra',
            type: 'error',
            show: true,
          }),
        )
      } finally {
        // Clear the input value to reset the file input
        if (imageInputRef.current) {
          imageInputRef.current.value = ''
        }
      }
    }
  }

  const handleDelImg = (id: string) => {
    setPostContent((before: any) => ({
      ...before,
      medias: before.medias.filter((el: any) => el.id !== id),
    }))
  }

  const handlePost = async () => {
    const params = {
      ...postContent,
      postId: postData.postId,
      parentId: parentId,
    }
    try {
      const ref: any = await postComment(params)
      dispatch(setPostIdUpdate(postData.postId))
      dispatch(
        setToast({
          message: 'Bình luận thành công!',
          type: 'success',
          show: true,
        }),
      )
      setPostContent({
        medias: [],
      })
      if (handleAfterReply) {
        handleAfterReply(parentId)
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || 'Có lỗi xảy ra đéo j',
          type: 'error',
          show: true,
        }),
      )
    }
  }

  const editorValue = postContent.content || ''
  const isDisabled =
    editorValue.replace(/<(.|\n)*?>/g, '').trim().length === 0 &&
    !editorValue.includes('<img') &&
    isEmpty(postContent?.medias)
  return (
    <div className="w-full">
      <div className="rounded-lg bg-[#F5F5F5] border border-[#D1D1D1] p-3 flex flex-col gap-2">
        <Editor
          placeholder="Viết bình luận ..."
          minHeight={'20px'}
          data={postContent.content}
          onChange={handleChangeContent}
        />
        <ListImgComments handleDelImg={handleDelImg} list={postContent.medias || []} />
        <div className="hidden">
          <input
            accept="image/*,video/*"
            onChange={(e) => handleUploadFile(e, 'IMAGE')}
            type="file"
            ref={imageInputRef}
            style={{ display: 'none' }}
            multiple // Cho phép chọn nhiều
          />
        </div>
        <div className="w-full flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <button className="flex items-center gap-1" onClick={() => triggerInput(imageInputRef)}>
              <Image src={FileComment} alt={''} height={24} width={24} />
            </button>
            <EmojiChat handleClick={onEmojiClick}>
              <Image src={Emoji} alt={''} height={24} width={24} />
            </EmojiChat>
          </div>
          <button
            onClick={handlePost}
            disabled={isDisabled}
            className={clsx(
              `h-8 rounded w-[52px] text-white font-inter-500 text-14-20`,
              isDisabled ? 'bg-[#B0B0B0]' : 'bg-secondaryV3',
            )}
          >
            Đăng
          </button>
        </div>
      </div>
    </div>
  )
}

export default PostCommentAction
