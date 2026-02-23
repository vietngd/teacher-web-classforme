import { Avatar } from '@mui/material'

import { useAppSelector } from '@mfc/redux/hooks'

const UserPostHeader = () => {
  const { profile, users } = useAppSelector((state) => state.common)
  const { groupDetail } = useAppSelector((state) => state.community)
  const uerInfo = groupDetail?.members?.find((el: any) => el.aid == profile.uai)
  return (
    <div className="w-full relative flex justify-between items-center">
      <div className="flex gap-2 items-center">
        <div className="relative">
          <Avatar
            sx={{
              width: 48,
              height: 48,
            }}
            alt="Travis Howard"
            src={profile?.avatar}
          >
            {profile?.name?.substring(0, 1)}
          </Avatar>
        </div>
        <div>
          <div className="font-inter-700 text-14-20 text-black">{profile?.name}</div>
          <div className="flex gap-2 items-center pt-1">
            {uerInfo?.displayRole == 'TEACHER' && (
              <div className="font-inter-500 text-12-16 text-[#FB9F21] rounded bg-[#FFF6E9] px-2 py-[2px]">
                Giáo viên
              </div>
            )}
            {uerInfo?.displayRole == 'ADMIN' && (
              <div className="font-inter-500 text-12-16 text-[#2178FB] rounded bg-[#DDE9FF] px-2 py-[2px]">
                Quản trị viên
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserPostHeader
