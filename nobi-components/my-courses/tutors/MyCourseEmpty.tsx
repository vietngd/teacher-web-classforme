import React from 'react'
import Image from 'next/image'
import my_course_empty from '@mfc/assests/icons/course/my_course_empty.svg'
import { ButtonCommon } from '@mfc/nobi-components/common/button/Button'
import clsx from 'clsx'

interface EmptyOrderProps {
  title?: string
  subTitle: string
  // btnText: string
  // handleClick: () => void
  // buttonType?: 'primary' | 'secondary'
}

const MyCourseEmpty = ({ title, subTitle }: EmptyOrderProps) => {
  return (
    <div
      className={clsx(
        'w-full h-full min-h-[264px] md:min-h-[352px]',
        'py-[18px] md:py-10 px-0 md:px-[80px]',
        'items-center justify-center flex flex-col gap-6 md:gap-3'
      )}
    >
      <Image
        src={my_course_empty.src}
        width={0}
        height={0}
        alt=""
        className="w-[105px] h-[100px] md:w-[180px] md:h-[153px]"
      />
      <div>
        <div className="mb-2">
          {title && (
            <p className="text-center text-black text-14-20 md:text-20-28 font-inter-500 md:font-inter-700 tracking-[0.2px]">
              {title}
            </p>
          )}
          <p className="text-center text-black text-14-20 md:text-20-28 font-inter-500 md:font-inter-700 tracking-[0.2px]">
            {subTitle}
          </p>
        </div>
        {/*<div className="w-auto md:w-full flex items-center justify-center">*/}
        {/*  <ButtonCommon*/}
        {/*    title={btnText}*/}
        {/*    size={'s'}*/}
        {/*    onClick={handleClick}*/}
        {/*    disabled={false}*/}
        {/*    bgOnHover={buttonType === 'primary' ? '#059341' : '#FD7D9E'}*/}
        {/*    buttonType={buttonType || 'secondary'}*/}
        {/*    classCustom="!w-auto"*/}
        {/*  />*/}
        {/*</div>*/}
      </div>
    </div>
  )
}

export default MyCourseEmpty
