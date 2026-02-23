import { isEmpty } from '@mfc/helpers/utils/common'
import { IconButton, ImageListItemBar } from '@mui/material'
import XCircle from '@mfc/assests/icons/community/XCircle.svg'
import FileText from '@mfc/assests/icons/community/FileText_black.svg'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { MEDIA_TYPES, getSizeFile } from '@mfc/helpers/constants/community'
import dayjs from 'dayjs'
import Link from 'next/link'
import clsx from 'clsx'
import DetailPostPopupFullScreen from './DetailPostPopupFullScreen'
import PlayIcon from '@mfc/assests/icons/community/ic_Play_vid.svg'
import CreatedTime from '../CreatedTime'

interface imgProps {
  fileName?: string
  fileSize?: number
  fileType?: string
  id?: number
  path?: any
  url?: string
  type?: string
}

interface Props {
  list: imgProps[]
  handleDelImg?: any
  postData?: any
  isGroupPost?: boolean
}

const ListImgPost = (props: Props) => {
  const { list, handleDelImg, postData, isGroupPost } = props
  const [listMedias, setListMedias] = useState<imgProps[]>([])
  const [modal, setModal] = useState<any>({
    open: false,
  })
  const handleClose = () => {
    setModal({
      open: false,
    })
  }

  useEffect(() => {
    if (list) {
      setListMedias(list)
    }
  }, [list])

  if (isEmpty(list)) {
    return null
  }

  const renderMedia = (item: any, idx: number, totalShow: number, totalImages: number) => {
    const isImage = item.type === MEDIA_TYPES.IMAGE
    const handleClick = () => {
      if (!isEmpty(postData)) {
        setModal({
          open: true,
          data: postData,
          itemId: item.url,
        })
      }
    }

    return (
      <div
        key={idx}
        className={clsx(
          'w-full object-cover bg-neutral-200 relative cursor-pointer',
          totalShow === 1 && 'h-full max-h-[536px]',
          totalShow === 2 && 'h-1/2 max-h-[266px]',
          totalShow === 3 && 'h-1/3 max-h-[176px]',
        )}
        onClick={(e) => {
          e.stopPropagation()
          handleClick()
        }} // Thêm sự kiện onClick vào đây
      >
        {!isEmpty(handleDelImg) && (
          <ImageListItemBar
            actionIcon={
              <IconButton
                onClick={(e) => {
                  e.stopPropagation() // Ngăn sự kiện nổi bọt để không kích hoạt onClick của phần tử cha
                  handleDelImg(item.id)
                }}
              >
                <Image src={XCircle} alt={''} height={24} width={24} />
              </IconButton>
            }
            sx={{ bgColor: '#F0F0EE' }}
            position="top"
          />
        )}
        {isImage ? (
          <img
            className={clsx(
              'w-full h-full object-cover',
              totalShow === 1 && 'max-h-[536px]',
              totalShow === 2 && 'max-h-[266px]',
              totalShow === 3 && 'max-h-[176px]',
            )}
            srcSet={`${item.url}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
            src={`${item.url}?w=164&h=164&fit=crop&auto=format`}
            alt={item.fileName}
            loading="lazy"
          />
        ) : (
          <div className="relative w-full h-full object-cover">
            <video
              className={clsx(
                'w-full h-full object-cover',
                totalShow === 1 && 'max-h-[536px]',
                totalShow === 2 && 'max-h-[266px]',
                totalShow === 3 && 'max-h-[176px]',
              )}
              src={item.url}
            />
            <div className="w-full h-full bg-[#0000004D] absolute object-cover top-0 left-0  flex items-center justify-center">
              <img width={40} height={40} src={PlayIcon.src} alt={item.title} loading="lazy" />
            </div>
          </div>
        )}
        {totalImages > 3 && idx === 2 && (
          <div
            className={clsx(
              'absolute top-0 left-0 w-full h-full z-[1]',
              'flex items-center justify-center',
              'bg-[linear-gradient(0deg,rgba(0,0,0,0.50)_0%,_rgba(0,0,0,0.50)_100%)]',
            )}
          >
            <span className="text-white text-16-24 font-inter-700">+{totalImages - 3}</span>
          </div>
        )}
      </div>
    )
  }

  const renderImages = (images: any[]) => {
    const imageShow = images?.filter((el: any, idx: number) => idx < 3) || []
    const totalImages = images.length || 0
    const totalShow = imageShow.length || 0
    return (
      <div className="w-full h-full flex flex-col gap-1">
        {imageShow?.map((item: any, idx: number) => renderMedia(item, idx, totalShow, totalImages))}
      </div>
    )
  }

  const mediaList = listMedias?.filter((el) => el.type == MEDIA_TYPES.IMAGE || el.type == MEDIA_TYPES.VIDEO) || []
  const fileList = listMedias?.filter((el) => el.type == MEDIA_TYPES.FILE) || []
  const totalMedia = mediaList.length || 0
  const firstMediaItem = mediaList[0]
  const secondMediaList = mediaList?.filter((el: any, idx: number) => idx !== 0) || []
  return (
    <div>
      {modal?.open && (
        <DetailPostPopupFullScreen
          isGroupPost={isGroupPost}
          modal={modal}
          title={'Chi tiết bài viết'}
          handleClose={handleClose}
        />
      )}

      {!isEmpty(mediaList) && (
        <div className={clsx('flex gap-1 max-h-[536px] relative', !isEmpty(secondMediaList) ? 'h-[536px]' : 'h-auto')}>
          <div className="w-full relative">
            {firstMediaItem.type === MEDIA_TYPES.IMAGE ? (
              <img
                className="w-full h-full object-cover bg-neutral-200"
                srcSet={`${firstMediaItem?.url}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                src={`${firstMediaItem?.url}?w=164&h=164&fit=crop&auto=format`}
                alt={firstMediaItem?.fileName}
                loading="lazy"
              />
            ) : (
              <div className="relative w-full h-full object-cover">
                <video className="w-full h-full object-cover bg-neutral-200" src={firstMediaItem?.url} />
                <div className="w-full h-full bg-[#0000004D] absolute object-cover  flex items-center justify-center top-0 left-0">
                  <img width={40} height={40} src={PlayIcon.src} alt={firstMediaItem.fileName} loading="lazy" />
                </div>
              </div>
            )}
            {!isEmpty(handleDelImg) && (
              <ImageListItemBar
                actionIcon={
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelImg(firstMediaItem.id)
                    }}
                  >
                    <Image src={XCircle} alt={''} height={24} width={24} />
                  </IconButton>
                }
                sx={{ bgColor: '#F0F0EE' }}
                position="top"
              />
            )}
            {isEmpty(handleDelImg) && !isEmpty(postData) && (
              <button
                onClick={() => {
                  setModal({
                    open: true,
                    data: postData,
                    itemId: firstMediaItem.url,
                  })
                }}
                className="absolute w-full h-full top-0 left-0 z-10"
              ></button>
            )}
          </div>
          {totalMedia > 1 && (
            <div className={clsx('h-full max-h-[536px]', totalMedia === 2 ? 'w-full' : 'w-[176px] min-w-[176px]')}>
              {renderImages(secondMediaList)}
            </div>
          )}
        </div>
      )}
      <div className="w-full flex flex-col gap-2">
        {fileList?.map((item: any, idx: number) => (
          <div className="flex justify-between items-center">
            <Link key={idx} href={item.url}>
              <div className="flex gap-2 items-center">
                <div className="rounded-lg bg-[#F5F5F5] p-2">
                  <Image src={FileText} alt={''} height={24} width={24} />
                </div>
                <div>
                  <div className="font-inter-500 text-14-20 text-[#2178FB] line-clamp-1">
                    {item?.name || item?.fileName || 'Tập tin không tên'}
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className="font-inter-400 text-10-16 text-[#888888]">{getSizeFile(item?.fileSize || 0)}</div>
                    {postData?.postAt &&
                      <div className="flex items-center gap-2">
                        <div className='w-[4px] h-[4px] bg-[#888] rounded-[50%]' />
                        <span className='font-inter-400 text-10-16 text-[#888888]'>
                          <CreatedTime createdTime={postData?.postAt} hiddenIcon />
                        </span>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </Link>
            {!isEmpty(handleDelImg) && (
              <IconButton
                onClick={(e) => {
                  e.stopPropagation()
                  handleDelImg(item.id)
                }}
              >
                <Image src={XCircle} alt={''} height={24} width={24} />
              </IconButton>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ListImgPost
