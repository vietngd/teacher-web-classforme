import ChatCircleTextBlack from '@mfc/assests/icons/community/ChatCircleTextBlack.svg'
import IcSearchBox from '@mfc/assests/icons/ic_search.svg'
import { useAppSelector } from '@mfc/redux/hooks'
import { Avatar, InputAdornment, TextField } from '@mui/material'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useRef, useState } from 'react'
import { GroupProps } from './GroupDetailPage'
import { getRoleByUai } from '@mfc/helpers/constants/constants'
import { ROLES_DISPLAY_ADMIN } from '@mfc/helpers/constants/community'
interface Props {
  groupDetail: GroupProps
}

const MembersOfCommunity = (props: any) => {
  const router = useRouter()
  const { groupDetail } = useAppSelector((state) => state.community)
  const { profile } = useAppSelector((state) => state.common)

  const textFieldRef = useRef<HTMLInputElement>(null)

  const [searchText, setSearchText] = useState<string>('')

  const usersCommunity = groupDetail.members
    .filter((el: any) => !ROLES_DISPLAY_ADMIN.includes(el.displayRole))
    .filter((member: any) => member.name.toLowerCase().includes(searchText.toLowerCase()))
  const handleSearchChange = (event: any) => {
    setSearchText(event.target.value)
  }
  const showIconChat = (member: any) => {
    if (member.aid == profile?.uai) {
      return false
    }
    return true
  }

  const startChat = async (id: string) => {
    router.push({
      pathname: '/account/chat',
      query: {
        userChatId: id,
      },
    })
  }
  return (
    <div className="flex w-full mx-auto max-w-[614px] flex-col gap-2">
      <div className="w-full bg-white rounded p-4 flex flex-col gap-2">
        <div className="font-inter-700 text-14-20 text-black">Quản trị viên & người kiểm duyệt</div>
        {groupDetail?.members
          .filter((el: any) => ROLES_DISPLAY_ADMIN.includes(el.displayRole))
          ?.map((el: any, idx: number) => {
            return (
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                  <Avatar sx={{ width: 48, height: 48 }} alt="" src={el.avatar} />
                  <div>
                    <div className="font-inter-500 text-14-20 text-black">{el?.name}</div>
                    <div className="flex gap-2 items-center ">
                      {el?.displayRole == 'TEACHER' && (
                        <div className="font-inter-500 text-12-16 text-[#FB9F21] rounded bg-[#FFF6E9] px-2 py-[2px]">
                          Giáo viên
                        </div>
                      )}
                      {(el?.displayRole == 'ADMIN' || el?.displayRole == 'TEACHER') && (
                        <div className="font-inter-500 text-12-16 text-[#2178FB] rounded bg-[#DDE9FF] px-2 py-[2px]">
                          Quản trị viên
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                {showIconChat(el) && (
                  <button
                    onClick={() => {
                      startChat(el.aid)
                    }}
                  >
                    <Image alt="" height={20} width={20} src={ChatCircleTextBlack} />
                  </button>
                )}
              </div>
            )
          })}
      </div>
      <div className="w-full bg-white rounded p-4 flex flex-col gap-2">
        <div className="font-inter-700 text-14-20 text-black">Thành viên nhóm</div>
        <TextField
          size="small"
          placeholder={`Tìm kiếm thành viên`}
          fullWidth
          sx={{
            mt: 0,
            mb: 0,
            '&:hover fieldset': {
              border: '1px solid #9CBAFF !important',
            },
            '.Mui-disabled:hover fieldset': {
              border: '1px solid !important',
            },
          }}
          inputProps={{
            style: { fontSize: 14, padding: '0 8px', height: 40 },
          }}
          InputProps={{
            inputRef: textFieldRef,
            startAdornment: (
              <InputAdornment position="start">
                <img src={IcSearchBox.src} alt="" width={24} height={24} className="h-6 w-6" />
              </InputAdornment>
            ),
          }}
          onClick={(e) => {
            e.stopPropagation()
          }}
          onChange={handleSearchChange}
        />
        {usersCommunity?.map((el: any, idx: number) => {
          return (
            <div className="flex justify-between items-center">
              <div className="flex gap-2 items-center">
                <Avatar sx={{ width: 48, height: 48 }} alt="" src={el.avatar} />
                <div>
                  <div className="font-inter-500 text-14-20 text-black">{el?.name}</div>
                  <div className="flex gap-2 items-center ">
                    {el?.role?.includes('admin') && (
                      <div className="font-inter-500 text-12-16 text-[#2178FB] rounded bg-[#DDE9FF] px-2 py-[2px]">
                        Quản trị viên
                      </div>
                    )}
                    {el?.role?.includes('censor') && (
                      <div className="font-inter-500 text-12-16 text-[#05B555] rounded bg-[#DFF6E4] px-2 py-[2px]">
                        Người kiểm duyệt
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {/* <div>
                <Image alt="" height={20} width={20} src={ChatCircleTextBlack} />
              </div> */}
            </div>
          )
        })}
      </div>
    </div>
  )
}
export default MembersOfCommunity
