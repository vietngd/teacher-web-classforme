import FileText from '@mfc/assests/icons/community/FileText.svg'
import PlayIcon from '@mfc/assests/icons/community/ic_Play_vid.svg'
import File from '@mfc/assests/icons/community/ic_file_post.svg'
import LinkIcon from '@mfc/assests/icons/community/icon_link.svg'
import { convertFileSize, isEmpty } from '@mfc/helpers/utils/common'

import Image from 'next/image'
import Link from 'next/link'

import { getMediasListInGroup } from '@mfc/helpers/api/community'
import { MEDIA_TYPES } from '@mfc/helpers/constants/community'
import { setToast } from '@mfc/redux/slices/common'
import { ImageList, ImageListItem } from '@mui/material'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import DetaiImagePopup from './post/post-dialog/DetaiImagePopup'

export const ImageListCommunity = ({ handleShowAll, isShowAll }: any) => {
  const router = useRouter()
  const { id } = router.query
  const [mediaList, setMediaList] = useState<any[]>([])
  const dispatch = useDispatch()
  const [modal, setModal] = useState<any>({
    open: false,
  })

  const handleClose = () => {
    setModal({
      open: false,
    })
  }

  const fetMediaListInGroup = async () => {
    try {
      const ref = await getMediasListInGroup(id as string, {
        size: 100,
        page: 0,
        types: `${MEDIA_TYPES.IMAGE},${MEDIA_TYPES.VIDEO} `,
      })
      setMediaList(ref?.data?.data?.items || [])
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
    if (id) {
      fetMediaListInGroup()
    }
  }, [id])

  const maxItemsToShow = isShowAll ? 100 : 12
  const filteredItems = mediaList.slice(0, maxItemsToShow)
  if (isEmpty(filteredItems)) {
    return <EmptyFile />
  }

  return (
    <div className="w-full flex flex-col gap-3">
      <ImageList cols={3} rowHeight={90}>
        {filteredItems.map((item, index) => (
          <ImageListItem
            key={index}
            className="cursor-pointer bg-slate-100 overflow-hidden"
            onClick={() => {
              setModal({
                open: true,
                data: item,
              })
            }}
          >
            <div className="relative h-full">
              {item.mediaType == MEDIA_TYPES.VIDEO && (
                <div className="w-full h-full bg-[#0000004D] absolute object-cover  flex items-center justify-center">
                  <img width={20} height={20} src={PlayIcon.src} alt={item.title} loading="lazy" />
                </div>
              )}
              {item.mediaType == MEDIA_TYPES.VIDEO ? (
                <video className="w-full h-full object-cover bg-neutral-200" src={item?.url} />
              ) : (
                <img
                  style={{
                    imageRendering: 'pixelated',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                  srcSet={`${item.url}?w=90&h=90&fit=crop&auto=format&dpr=2 2x`}
                  src={`${item.url}?w=90&h=90&fit=crop&auto=format`}
                  alt={item.title}
                  loading="lazy"
                />
              )}
            </div>
          </ImageListItem>
        ))}
      </ImageList>
      {!isShowAll && mediaList?.length > 12 && (
        <button
          onClick={handleShowAll}
          className="bg-white w-auto rounded h-10 px-2 flex items-center justify-center text-[#059341] border-2 border-[#059341] text-14-20 font-inter-500"
        >
          <span>Xem tất cả</span>
        </button>
      )}
      <DetaiImagePopup modal={modal} title={'Chi tiết ảnh/video'} handleClose={handleClose} />
    </div>
  )
}

export const FileListCommunity = ({ handleShowAll, isShowAll }: any) => {
  const router = useRouter()
  const { id } = router.query
  const [mediaList, setMediaList] = useState<any[]>([])
  const dispatch = useDispatch()

  const fetMediaListInGroup = async () => {
    try {
      const ref = await getMediasListInGroup(id as string, {
        size: 100,
        page: 0,
        types: `${MEDIA_TYPES.FILE}`,
      })
      setMediaList(ref?.data?.data?.items || [])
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
    if (id) {
      fetMediaListInGroup()
    }
  }, [id])

  const maxItemsToShow = isShowAll ? 100 : 12
  const filteredItems = mediaList.slice(0, maxItemsToShow)
  if (isEmpty(filteredItems)) {
    return <EmptyFile />
  }
  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex flex-col gap-3 w-full">
        {filteredItems.map((file) => (
          <Link key={file?.id} href={file.url}>
            <div className="flex gap-2 items-center">
              <Image alt="" height={40} width={40} src={File} />
              <div className="w-full overflow-hidden">
                <div className="text-black font-inter-500 text-14-20 max-w-full line-clamp-1 break-words">
                  {file?.fileName}
                </div>
                <div className="flex gap-2 text-[#888888] font-inter-400 text-10-16">
                  <div>{convertFileSize(file?.fileSize ? file.fileSize : 0)}</div>
                  <div className="flex items-center gap-1">
                    <span className="h-[3px] w-[3px] rounded-full bg-[#888888]"></span>{' '}
                    <span>{dayjs(file.createdAt).format('DD/MM/YYYY')} </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {!isShowAll && mediaList?.length > 12 && (
        <button
          onClick={handleShowAll}
          className="bg-white w-auto rounded h-10 px-2 flex items-center justify-center text-[#059341] border-2 border-[#059341] text-14-20 font-inter-500"
        >
          <span>Xem tất cả</span>
        </button>
      )}
    </div>
  )
}

export const LinkListCommunity = ({ handleShowAll, isShowAll }: any) => {
  const router = useRouter()
  const { id } = router.query
  const [mediaList, setMediaList] = useState<any[]>([])
  const dispatch = useDispatch()

  const fetMediaListInGroup = async () => {
    try {
      const ref = await getMediasListInGroup(id as string, {
        size: 100,
        page: 0,
        types: `${MEDIA_TYPES.LINK}`,
      })
      setMediaList(ref?.data?.data?.items || [])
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
    if (id) {
      fetMediaListInGroup()
    }
  }, [id])
  const maxItemsToShow = isShowAll ? 100 : 12
  const filteredItems = mediaList.slice(0, maxItemsToShow)
  if (isEmpty(filteredItems)) {
    return <EmptyFile />
  }
  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex flex-col gap-3 w-full">
        {filteredItems.map((file) => (
          <div className="flex gap-2 items-center">
            <Image alt="" height={40} width={40} src={LinkIcon} />
            <div>
              <div className="text-black font-inter-500 text-14-20">{file?.name}</div>
              <div className="flex gap-2 text-[#888888] font-inter-400 text-10-16">
                <Link href="classforme.com.vn" className="text-[#4D67FF] text-10-16 font-inter-400">
                  classforme.com.vn
                </Link>
                <div className="flex items-center gap-1">
                  <span className="h-[3px] w-[3px] rounded-full bg-[#888888]"></span> <span>16/3/2024</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!isShowAll && mediaList?.length > 12 && (
        <button
          onClick={handleShowAll}
          className="bg-white w-auto rounded h-10 px-2 flex items-center justify-center text-[#059341] border-2 border-[#059341] text-14-20 font-inter-500"
        >
          <span>Xem tất cả</span>
        </button>
      )}
    </div>
  )
}

export const EmptyFile = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-2 pt-10">
      <Image alt="" height={48} width={48} src={FileText} />
      <div className="text-14-20 font-inter-400">Hiện tại chưa có tệp nào được chia sẻ</div>
    </div>
  )
}
