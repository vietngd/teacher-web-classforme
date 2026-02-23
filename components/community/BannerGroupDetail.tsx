import Bell from '@mfc/assests/icons/community/Bell.svg'
import ChatCircleText from '@mfc/assests/icons/community/ChatCircleText.svg'
import Users from '@mfc/assests/icons/community/Users.svg'
import IcSearchBox from '@mfc/assests/icons/ic_search.svg'

import { TabCommunity } from '@mfc/helpers/constants/community'
import { useAppSelector } from '@mfc/redux/hooks'
import { Avatar } from '@mui/material'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import MaxContentCommunity from './MaxContentCommunity'

const BannerGroupDetail = (props: any) => {
  const { groupDetail } = useAppSelector((state) => state.community)

  const [itemSelect, setItemSelect] = useState<string | null>('feeds')
  const router = useRouter()
  const { tab, id } = router.query

  useEffect(() => {
    setItemSelect((tab as string | null) || 'feeds')
  }, [tab])
  return (
    <MaxContentCommunity>
      <div className="w-full relative">
        <div className="w-full absolute top-0 left-0 mx-auto pt-2 bg-white">
          <Image
            src={groupDetail?.bannerUrl}
            width={932}
            height={78}
            alt=""
            className="w-full max-h-[78px] object-cover h-auto rounded-lg overflow-hidden"
          />
        </div>
        <div className="w-full pt-[70px] flex justify-between items-end px-6">
          <div className="flex flex-1 gap-2 items-center">
            <Avatar
              sx={{
                width: 112,
                height: 112,
              }}
              alt=""
              src={groupDetail?.bannerUrl}
            />
            <div className="flex flex-1 gap-2 justify-between items-center">
              <div className="flex-1">
                <div className="font-inter-700 text-16-24 text-black line-clamp-1">{groupDetail?.groupName}</div>
                <div className="flex gap-1 items-center">
                  <Image src={Users} width={20} height={20} alt="" />
                  <button
                    className="text-[#454545] font-inter-500 text-14-20"
                    onClick={() => {
                      router.push({
                        query: { ...router.query, tab: 'members' },
                      })
                    }}
                  >
                    {groupDetail?.quantityMembers} thành viên
                  </button>
                </div>
              </div>
              <div className="flex gap-2 p-1 items-center">
                <button className="bg-[#F5F5F5] rounded-lg h-10 w-10">
                  <Image src={IcSearchBox.src} alt="" width={24} height={24} />
                </button>
                <button className="bg-[#FD7D9E] rounded h-10 w-10">
                  <Image src={Bell.src} alt="" width={24} height={24} />
                </button>
                <button className="bg-white w-auto rounded h-10 px-2 flex items-center text-[#059341] border-2 border-[#059341] text-14-20 font-inter-500">
                  <Image src={ChatCircleText.src} alt="" width={24} height={24} />
                  <span>Nhắn tin </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-[1px] bg-[#F5F5F5] my-3"></div>
        <div>
          <div className="flex gap-6">
            {TabCommunity.map((el: any, idx: number) => (
              <button
                key={idx}
                onClick={() => {
                  router.push({
                    query: { ...router.query, tab: el.type },
                  })
                }}
                className={`text-14-20 pb-[6px] border-b-2 ${el.type == itemSelect ? 'text-[#252EAE] font-inter-700 border-[#252EAE]' : 'text-[#B0B0B0] font-inter-400 border-white'}`}
              >
                {el.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </MaxContentCommunity>
  )
}
export default BannerGroupDetail
