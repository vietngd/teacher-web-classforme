import { isEmpty } from "@mfc/helpers/utils/common"
import { useAppSelector } from "@mfc/redux/hooks"
import Image from "next/image"
import { useRouter } from "next/router"
import { Fragment } from "react"
import CommunityMenu from "./CommunityMenu"
import EmptyGroups from "./EmptyGroups"
import MaxContentCommunity from "./MaxContentCommunity"

const MyGroup = () => {
  const { myGroups } = useAppSelector((state) => state.community)
  const router = useRouter()

  const renderGroupItem = (item: any) => {
    return (
      <div
        className='py-3 px-4 rounded-[4px] flex items-center gap-2 cursor-pointer bg-white'
        onClick={() => router.push(`/account/community/group/${item.groupId}`)}
      >
        <Image src={item?.bannerUrl} width={56} height={56} className="w-[56px] h-[56px] rounded-full object-cover" alt="" />
        <div className='flex flex-col'>
          <p className='text-14-20 font-inter-500 text-black'>{item.groupName} {`(${item.quantityMembers} thành viên)`} </p>
        </div>
      </div>
    )
  }
  return (
    <div className="flex">
      <CommunityMenu />
      <MaxContentCommunity classes={'max-w-[852px] py-6'}>
        {!isEmpty(myGroups?.items) ?
          <>
            <div className="text-[#454545] text-12-16 font-inter-700 mb-2 pt-5">NHÓM CỦA TÔI</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myGroups?.items.map((el: any, idx: number) => {
                return (
                  <Fragment key={idx}>
                    {renderGroupItem(el)}
                  </Fragment>
                )
              })}
            </div>
          </> :
          <EmptyGroups />
        }
      </MaxContentCommunity>
    </div>
  )
}
export default MyGroup 