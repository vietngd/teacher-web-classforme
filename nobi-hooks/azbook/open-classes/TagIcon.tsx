import React from 'react'
import clsx from 'clsx'
import { isEmpty } from '@mfc/helpers/utils/common'

interface Props {
  item: any
}
const RenderTagEvent = (item: Props) => {
  const renderTag = () => {
    const ICTriaggle: React.FC<any> = ({ color }) => {
      return (
        <svg width="4" height="2" viewBox="0 0 4 2" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.93548 2L0 0H3.93548V2Z" fill={color} />
        </svg>
      )
    }
    const isStudent = item?.item?.targetAudience
    return (
      <div className="relative">
        <div
          className={clsx(
            'text-white text-12-16 md:text-lg w-[71px] h-[20px] flex justify-center items-center font-bold relative',
            isStudent === null ? 'hidden' : isStudent === 'STUDENT' ? 'bg-[#4D67FF]' : 'bg-[#F96855]',
          )}
        >
          {isStudent === null ? null : isStudent === 'STUDENT' ? 'Học sinh' : 'Phụ huynh'}
          <div className="absolute bottom-[-2px] left-0">
            <ICTriaggle color={isStudent === 'STUDENT' ? '#2538AB' : '#B81C1B'} />
          </div>
        </div>
      </div>
    )
  }
  return <div>{!isEmpty(item?.item?.targetAudience) && <div>{renderTag()}</div>}</div>
}
export default RenderTagEvent
