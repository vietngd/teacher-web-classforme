import { useEffect, useRef, useState } from 'react'
import postJson from '../../../../public/post.json'
import PostHeader from '../PostHeader'
import FileComment from '@mfc/assests/icons/community/ic_FileText_blue.svg'
import ImgBlue from '@mfc/assests/icons/community/ic_img_blue.svg'
import IcInfo from '@mfc/assests/icons/community/ic_Info.svg'
import PostDialog from './PostDialog'
import {
  createUploadUrlCommunity,
  postContext,
  postContextUpdate,
  useHandleUploadAssignmentCommunity,
} from '@mfc/helpers/api/community'
import { setToast } from '@mfc/redux/slices/common'
import Image from 'next/image'
import { useDispatch } from 'react-redux'
import Editor from '../Editor'
import { Popover } from '@mui/material'
import { validateFileSizeCommunity } from '@mfc/helpers/constants/community'
import ListImgPost from './ListImgPost'
import { useRouter } from 'next/router'
import UserPostHeader from './UserPostHeader'
import { isEmpty } from '@mfc/helpers/utils/common'
import clsx from 'clsx'
import { setPostIdUpdate } from '@mfc/redux/slices/community'

export interface ContentProps {
  medias: any[]
  contextId?: string
  content?: string
}

const CreatedPostPopup = ({ modal, handleClose, title }: any) => {
  const router = useRouter()
  const { id } = router.query
  const [requestUploadFile] = useHandleUploadAssignmentCommunity()

  const [postContent, setPostContent] = useState<ContentProps>({
    medias: [],
  })
  const dispatch = useDispatch()

  const imageInputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  const triggerInput = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current) {
      ref.current.click()
    }
  }

  const handleUploadFile = async (event: React.ChangeEvent<HTMLInputElement>, type: 'IMAGE' | 'FILE' | 'VIDEO') => {
    const files = event.target.files ? Array.from(event.target.files) : []
    if (!files.length) return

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
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
    }
  }

  const handlePost = async () => {
    const params = {
      ...postContent,
      contextId: id,
    }
    try {
      if (modal.data) {
        const ref: any = await postContextUpdate(params, modal.data.postId)
        dispatch(setPostIdUpdate(modal.data.postId))
      } else {
        const ref: any = await postContext(params)
      }
      dispatch(
        setToast({
          message: 'Đăng bài thành công!',
          type: 'success',
          show: true,
        }),
      )
      handleClose()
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

  const handleDelImg = (id: string) => {
    setPostContent((before: any) => ({
      ...before,
      medias: before.medias.filter((el: any) => el.id !== id),
    }))
  }

  const hasImage = postContent?.medias?.some((el) => el.type === 'IMAGE')
  const hasFile = postContent?.medias?.some((el) => el.type === 'FILE')
  const hasVideo = postContent?.medias?.some((el) => el.type === 'VIDEO')

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  const handlePopoverOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handlePopoverClose = () => {
    setAnchorEl(null)
  }

  const handleChangeContent = (content: string) => {
    setPostContent((before: any) => ({
      ...before,
      content: content,
    }))
  }

  const open = Boolean(anchorEl)

  useEffect(() => {
    if (modal?.data) {
      setPostContent({
        ...modal?.data,
        medias: modal?.data.postMedias || [],
      })
    } else {
      setPostContent({
        medias: [],
      })
    }
  }, [modal])
  const editorValue = postContent.content || ''
  const isDisabled =
    editorValue.replace(/<(.|\n)*?>/g, '').trim().length === 0 &&
    !editorValue.includes('<img') &&
    isEmpty(postContent?.medias)
  return (
    <PostDialog open={modal.open} handleClose={handleClose} title={title}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col max-h-[600px] overflow-y-auto gap-4 pr-2">
          <UserPostHeader />
          <Editor
            data={postContent.content}
            onChange={handleChangeContent}
            customClassName="custom-create-post-community"
          />
          <ListImgPost handleDelImg={handleDelImg} list={postContent.medias || []} />
        </div>
        <div className="flex justify-between items-center gap-4">
          <div className="hidden">
            <input
              accept="image/*,video/*"
              onChange={(e) => handleUploadFile(e, 'IMAGE')}
              type="file"
              ref={imageInputRef}
              style={{ display: 'none' }}
              multiple // Cho phép chọn nhiều
            />
            <input
              accept="application/pdf, application/vnd.ms-excel"
              onChange={(e) => handleUploadFile(e, 'FILE')}
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              multiple // Cho phép chọn nhiều
            />
            <input
              accept="video/*"
              onChange={(e) => handleUploadFile(e, 'VIDEO')}
              type="file"
              ref={videoInputRef}
              style={{ display: 'none' }}
              multiple // Cho phép chọn nhiều
            />
          </div>
          <div className="flex items-center gap-8">
            <button disabled={hasFile} className="flex items-center gap-1" onClick={() => triggerInput(imageInputRef)}>
              <Image src={ImgBlue} alt="" height={24} width={24} />
              <div className="text-14-20 font-inter-500 text-[#4D67FF]">Hình ảnh/Video</div>
            </button>
            <button
              disabled={hasImage || hasVideo}
              className="flex items-center gap-1"
              onClick={() => triggerInput(fileInputRef)}
            >
              <Image src={FileComment} alt="" height={24} width={24} />
              <div className="text-14-20 font-inter-500 text-[#4D67FF]">File</div>
              <Image
                src={IcInfo}
                alt=""
                height={20}
                width={20}
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
              />
              <Popover
                id="mouse-over-popover"
                sx={{
                  pointerEvents: 'none',
                }}
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'center',
                }}
                transformOrigin={{
                  vertical: 'bottom',
                  horizontal: 'center',
                }}
                onClose={handlePopoverClose}
                disableRestoreFocus
              >
                <div className="px-2 py-[10px] w-[180px] text-14-20 font-inter-400">
                  Cỡ lớn nhất - 25 MB Định dạng PDF, DOCX
                </div>
              </Popover>
            </button>
          </div>
          <button
            disabled={isDisabled}
            className={clsx(
              'h-9 text-white font-inter-500 text-14-20 rounded px-6',
              isDisabled ? 'bg-[#B0B0B0]' : 'bg-[#FD7D9E]',
            )}
            onClick={() => {
              handlePost()
            }}
          >
            Đăng bài
          </button>
        </div>
      </div>
    </PostDialog>
  )
}

export default CreatedPostPopup
