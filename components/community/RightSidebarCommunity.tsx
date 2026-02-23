import CaretLeft from '@mfc/assests/icons/community/CaretLeft.svg'
import { useAppSelector } from '@mfc/redux/hooks'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { FileListCommunity, ImageListCommunity, LinkListCommunity } from './ImageList'

const RightSidebarCommunity = () => {
  const router = useRouter()
  const { id } = router.query
  const [itemSelect, setItemSelect] = useState<number>(1)
  const [isShowAll, setIsShowAll] = useState<boolean>(false)
  const { groupDetail } = useAppSelector((state) => state.community)
  const handleShowAll = () => {
    setIsShowAll(true)
    window.scroll({ top: 200, behavior: 'smooth' })
  }
  const tabs: any[] = [
    {
      name: 'Ảnh/Video',
      id: 1,
      component: <ImageListCommunity isShowAll={isShowAll} handleShowAll={handleShowAll} />,
    },
    {
      name: 'Tệp',
      id: 2,
      component: <FileListCommunity handleShowAll={handleShowAll} />,
    },
    {
      name: 'Liên kết',
      id: 3,
      component: <LinkListCommunity handleShowAll={handleShowAll} />,
    },
  ]

  useEffect(() => {
    if (id) {
      setIsShowAll(false)
    }
  }, [id])
  return (
    <div className="w-[300px] bg-white rounded lg:min-h-[800px] p-4">
      {isShowAll ? (
        <button
          onClick={() => {
            setIsShowAll(false)
          }}
          className="text-12-16 font-inter-500 flex gap-1 items-center"
        >
          <Image alt="" height={24} width={24} src={CaretLeft} />
          TỆP PHƯƠNG TIỆN
        </button>
      ) : (
        <div className="w-full flex flex-col gap-4">
          <div>
            <div className="text-14-20 font-inter-500">GIỚI THIỆU</div>
            <div className="text-14-20 font-inter-400 pt-2 text-[#454545]"> {groupDetail?.description}</div>
          </div>
          <div className="grid grid-cols-2">
            <div className="flex flex-col items-center justify-center">
              <div className="text-24-32 font-inter-700 text-black">{groupDetail?.quantityMembers}</div>
              <div className="text-12-16 font-inter-400 text-[#454545]">thành viên</div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="text-24-32 font-inter-700 text-black">{groupDetail?.quantityMembers}</div>
              <div className="text-12-16 font-inter-400 text-[#454545]">thành viên online</div>
            </div>
          </div>
          <div className=" mx-2 h-[1px] bg-[#F5F5F5]"></div>
          <div className="text-14-20 font-inter-500">TỆP PHƯƠNG TIỆN</div>
        </div>
      )}
      <div className="flex flex-col gap-4 pt-4">
        <div className="flex gap-6">
          {tabs.map((el: any) => (
            <button
              onClick={() => {
                setItemSelect(el.id)
              }}
              key={el.id}
              className={`text-14-20 ${el.id == itemSelect ? 'text-[#252EAE] font-inter-700 ' : 'text-[#B0B0B0] font-inter-400'}`}
            >
              {el.name}
            </button>
          ))}
        </div>
        <div>
          {tabs.map((el: any, idx: number) => {
            if (el.id == itemSelect) {
              return <Fragment key={idx}>{el.component} </Fragment>
            }
          })}
        </div>
      </div>
    </div>
  )
}

export default RightSidebarCommunity
