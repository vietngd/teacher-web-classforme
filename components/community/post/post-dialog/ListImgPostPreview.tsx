import ic_new_feed from '@mfc/assests/icons/community/ic_slide_arrow.svg'
import { MEDIA_TYPES } from '@mfc/helpers/constants/community'
import { IconButton } from '@mui/material'
import { useState, useEffect } from 'react'
import { useSwipeable } from 'react-swipeable'

interface imgProps {
  fileName?: string
  fileSize?: number
  fileType?: string
  id?: number
  url?: string
  type?: string
}

interface Props {
  list: imgProps[]
  itemId: string
}

const ListImgPostPreview = ({ list, itemId }: Props) => {
  const initialIndex = list.findIndex((item) => item.url === itemId)
  const [currentIdx, setCurrentIdx] = useState(initialIndex !== -1 ? initialIndex : 0)

  const handleNext = () => {
    setCurrentIdx((prevIndex) => (prevIndex + 1) % list.length)
  }

  const handlePrev = () => {
    setCurrentIdx((prevIndex) => (prevIndex - 1 + list.length) % list.length)
  }

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => handleNext(),
    onSwipedRight: () => handlePrev(),
    trackMouse: true,
  })

  const currentMedia = list[currentIdx]

  if (!currentMedia) return null

  return (
    <div {...swipeHandlers} className="relative w-full h-full">
      {list.length > 1 &&
        <IconButton onClick={handlePrev} className="absolute left-0 top-1/2 -translate-y-1/2 z-10">
          <img src={ic_new_feed.src} alt="" className="h-10 w-10" />
        </IconButton>
      }
      {currentMedia.type === MEDIA_TYPES.IMAGE ? (
        <img src={currentMedia.url} alt={currentMedia.fileName} className="w-full h-full object-contain" />
      ) : (
        <video src={currentMedia.url} className="w-full h-full object-cover" controls autoPlay />
      )}
      {list.length > 1 &&
        <IconButton onClick={handleNext} className="absolute right-0 top-1/2 -translate-y-1/2 z-10">
          <img src={ic_new_feed.src} alt="" className="h-10 w-10 rotate-180" />
        </IconButton>
      }
    </div>
  )
}

export default ListImgPostPreview
