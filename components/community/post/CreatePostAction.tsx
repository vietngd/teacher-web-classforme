import { myGroups } from '@mfc/helpers/constants/community'
import { Avatar, TextareaAutosize } from '@mui/material'
import { useRouter } from 'next/router'
import { useState } from 'react'
import CreatedPostPopup from './post-dialog/CreatedPostPopup'
import { useAppSelector } from '@mfc/redux/hooks'

const CreatePostAction = ({ fetPostListInGroup }: any) => {
  const router = useRouter()
  const { id } = router.query
  const groupInfo = myGroups.find((el: any) => el.id === Number(id))
  const [modal, setModal] = useState<any>({
    open: false,
  })
  const { profile, users } = useAppSelector((state) => state.common)

  const handleClose = () => {
    setModal({
      open: false,
    })
    fetPostListInGroup()
  }
  return (
    <div className="w-full bg-white rounded py-2 px-4">
      <div className="w-full flex gap-4 items-start">
        <Avatar sx={{ width: 48, height: 48 }} alt="" src={profile?.avatar}>
          {profile?.name?.substring(0, 1)}
        </Avatar>
        <div
          className="p-3 pb-1 bg-[#F5F5F5] w-full rounded-lg"
          onClick={() => {
            setModal({
              open: true,
            })
          }}
        >
          <TextareaAutosize
            readOnly
            className="w-full outline-none text-14-20 font-inter-400 resize-none border-none  bg-[#F5F5F5]"
            placeholder="Bạn viết gì đi"
            minRows={1}
          />
        </div>
      </div>
      <CreatedPostPopup modal={modal} title={'Tạo bài viết'} handleClose={handleClose} />
    </div>
  )
}

export default CreatePostAction
