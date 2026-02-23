import ChatCircleTextBlack from '@mfc/assests/icons/community/CaretDown.svg'
import { isEmpty } from '@mfc/helpers/utils/common'
import Image from 'next/image'
import { useState } from 'react'
import PopularPostItem from './PopularPostItem'
import { useAppSelector } from '@mfc/redux/hooks'

const PopularPost = () => {
  const [isShow, setIsShow] = useState<boolean>(false)
  const { groupDetail } = useAppSelector((state) => state.community)
  const postList = groupDetail?.postPined

  if (isEmpty(postList)) {
    return <></>
  }

  return (
    <div className="w-full bg-white rounded p-4 flex flex-col gap-2">
      <div
        className="w-full flex items-center justify-between cursor-pointer"
        onClick={() => {
          setIsShow(!isShow)
        }}
      >
        <div className="text-14-20 font-inter-700">Tin nổi bật</div>
        <button>
          <Image alt="" height={20} width={20} src={ChatCircleTextBlack} className={isShow ? 'rotate-180' : ''} />
        </button>
      </div>
      {isShow && (
        <div className="grid grid-cols-2 gap-2">
          {postList.map((el: any, index: number) => {
            if (index < 2) {
              return <PopularPostItem key={index} postData={el} />
            }
          })}
        </div>
      )}
    </div>
  )
}

export default PopularPost
