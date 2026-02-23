import clsx from 'clsx'
import React, { useEffect, useRef, useState } from 'react'
// import clsx from 'clsx'
// import Image from 'next/image'
// import ArrowActiveIcon from "@mfc/assests/images/practice/arrow-right-active.svg";
// import Arrow from '@mfc/assests/icons/ic_CaretDown.svg'

interface Props {
  children: React.ReactNode
  numberOfLine?: number
  lineHeigth?: number
  classes?: string
  moreTextClasses?: string
  elementId?: string
}

const ViewMoreContent: React.FC<Props> = ({ children, numberOfLine, lineHeigth, classes, moreTextClasses, elementId }) => {
  const eleRef = useRef<HTMLDivElement | null>(null)
  const [hasMore, setHasMore] = useState<boolean>(false)
  const [isExpanse, setIsExpanse] = useState<boolean>(false)
  const totalLines: number = numberOfLine || 5
  const lineH = lineHeigth || 24

  const checHasMore = () => {
    const divElement = eleRef.current as HTMLDivElement
    if (divElement) {
      // const desHeight = divElement.getBoundingClientRect().height
      const scrollHeight = divElement.scrollHeight
      // requirement: Show 10 lines by default, longer than 10 lines expands all text
      // lineHeigth: 24
      setHasMore(scrollHeight > lineH * totalLines)
    }
  }

  useEffect(() => {
    // setTimeout(() => {
    const divElement = eleRef.current as HTMLDivElement
    if (divElement) {
      checHasMore()
    }
    // }, 2000)
    // eslint-disable-next-line
  }, [eleRef, elementId])

  const handleToggleDesciption = () => {
    setIsExpanse((prevState) => !prevState)
  }

  return (
    <>
      <div
        ref={eleRef}
        id={elementId || "view_more_id"}
        className={clsx(
          'text-14-20 md:text-16-24 font-inter-400 relative w-full view-more-customV3 break-word',
          classes
        )}
        style={
          isExpanse
            ? {}
            : {
              display: '-webkit-box',
              WebkitLineClamp: totalLines,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              maxHeight: lineH * totalLines,
            }
        }
      >
        {children}
        {/* <div
          className={clsx(
            "absolute bottom-0 left-0 w-full h-[64px]",
            hasMore && !isExpanse ? 'bg-gradient-to-b from-white-0 to-white' : ''
          )}
        /> */}
      </div>

      {hasMore && (
        <div className="w-full flex mt-[8px] cursor-pointer gap-1" onClick={handleToggleDesciption}>
          <div className="font-inter-400 text-[#4D67FF] text-14-20 md:text-16-24"> {!isExpanse ? 'Xem thêm' : 'Rút gọn'}</div>
        </div>
      )}
    </>
  )
}

export default ViewMoreContent
