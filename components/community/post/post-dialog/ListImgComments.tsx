import { isEmpty } from '@mfc/helpers/utils/common'
import { IconButton, ImageList, ImageListItem, ImageListItemBar } from '@mui/material'
import XCircle from '@mfc/assests/icons/community/XCircle.svg'
import FileText from '@mfc/assests/icons/community/FileText_black.svg'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import PlayIcon from '@mfc/assests/icons/community/ic_Play_vid.svg'

import { MEDIA_TYPES, getSizeFile } from '@mfc/helpers/constants/community'
import DetaiImagePopup from './DetaiImagePopup'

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
}

const ListImgComments = (props: Props) => {
  const { list, handleDelImg } = props
  const [listMedias, setListMedias] = useState<imgProps[]>([])
  const [modal, setModal] = useState<any>({
    open: false,
  })

  const handleClose = () => {
    setModal({
      open: false,
    })
  }
  const getCols = () => {
    return 4
  }

  useEffect(() => {
    if (list) {
      setListMedias(list)
    }
  }, [list])

  if (isEmpty(list)) {
    return null
  }
  return (
    <div className="h-[72px] overflow-hidden">
      <DetaiImagePopup modal={modal} title={'Chi tiết ảnh/video'} handleClose={handleClose} />
      <ImageList cols={getCols()}>
        {listMedias?.map((item: any, idx: number) => (
          <ImageListItem
            key={idx}
            onClick={(e) => {
              if (isEmpty(handleDelImg)) {
                setModal({
                  open: true,
                  data: item,
                })
              }
            }}
          >
            {!isEmpty(handleDelImg) && (
              <ImageListItemBar
                actionIcon={
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelImg(item.id)
                    }}
                  >
                    <Image src={XCircle} alt={''} height={24} width={24} />
                  </IconButton>
                }
                sx={{
                  bgcolor: 'transparent',
                  zIndex: 99,
                }}
                position="top"
              />
            )}
            {item.type === MEDIA_TYPES.IMAGE ? (
              <img
                className="w-full h-full object-cover bg-neutral-200"
                srcSet={`${item?.url}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                src={`${item?.url}?w=164&h=164&fit=crop&auto=format`}
                alt={item?.fileName}
                loading="lazy"
              />
            ) : (
              <div className="relative h-full">
                <div className="w-full h-full z-0 bg-[#0000004D] absolute object-cover  flex items-center justify-center">
                  <img width={20} height={20} src={PlayIcon.src} alt={item.title} loading="lazy" />
                </div>
                <video className="w-full h-full object-cover bg-neutral-200" src={item?.url} />
              </div>
            )}
          </ImageListItem>
        ))}
      </ImageList>
    </div>
  )
}

export default ListImgComments
