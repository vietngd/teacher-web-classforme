import MoreHorizIcon from '@mui/icons-material/MoreHoriz'

import { Avatar } from '@mui/material'
import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import CreatedTime from './CreatedTime'

import IcBirdError from '@mfc/assests/images/bird-cry.svg'
import { fetPinPost, getDetailInfoGroup, getDetailMembersGroup } from '@mfc/helpers/api/community'
import { ButtonCommon } from '@mfc/nobi-components/common/button/Button'
import DialogCommon from '@mfc/nobi-components/common/dialog/DialogCommon'
import { useAppSelector } from '@mfc/redux/hooks'
import { setToast } from '@mfc/redux/slices/common'
import { setDetailGroup, setPostIdUpdate } from '@mfc/redux/slices/community'
import Image from 'next/image'
import { useDispatch } from 'react-redux'
import CreatedPostPopup from './post-dialog/CreatedPostPopup'

const PostHeader = (props: any) => {
  const { postData, isGroupPost, handleOpenAction, hiddenAction } = props
  // console.log(postData)

  const { groupDetail, myGroups } = useAppSelector((state) => state.community)
  const [onSuccess, setOnSuccess] = useState(() => () => {})
  const postPined = groupDetail.postPined || []
  const isPined = postPined?.some((el: any) => el?.postId == postData?.postId)

  const dispatch = useDispatch()

  const [isOpen, setIsOpen] = useState<boolean>(false)
  const ref: any = useRef(null)
  const [showPopUp, setShowPopUp] = useState<any>({})
  const [modal, setModal] = useState<any>({
    open: false,
  })

  const handleClose = () => {
    setModal({
      open: false,
    })
    setIsOpen(false)
  }

  const onClickOutside = (event: { target: any }) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setIsOpen(false)
    }
  }

  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  const handleSelectOptions = (option: any, type: string) => {
    switch (type) {
      case 'delete':
        setShowPopUp({
          open: true,
          content: 'Bạn có chắc chắn muốn xóa bài viết này này?',
        })
        break
      case 'cancelNoti':
        setShowPopUp({
          open: true,
          content: 'Bạn có chắc chắn muốn tắt thông báo bình luận này?',
        })
        break
      case 'pinPost':
        handlePinPost(postData?.postId, !isPined)
        break
      default:
        setModal({
          open: true,
          data: postData,
        })
    }
  }

  const displayOptions = [
    {
      name: 'Chỉnh sửa',
      id: 'edit',
    },
    // {
    //   name: 'Xóa',
    //   id: 'delete',
    // },
    {
      name: isPined ? 'Bỏ ghim bài viết' : 'Ghim bài viết',
      id: 'pinPost',
    },
  ]

  const handlePinPost = async (postId: string, isPin: boolean) => {
    try {
      const ref = await fetPinPost(groupDetail.groupId, postId, isPin)
      dispatch(
        setToast({
          message: isPined ? 'Bỏ ghim bài viết thành công!' : 'Ghim bài viết thành công!',
          type: 'success',
          show: true,
        }),
      )
      getDetailGroup()
      setShowPopUp({})
      setIsOpen(false)
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || 'Có lỗi xảy ra',
          type: 'error',
          show: true,
        }),
      )
    }
  }

  const getDetailGroup = async () => {
    try {
      const [ref, response] = await Promise.all([
        getDetailInfoGroup(groupDetail.groupId as string),
        getDetailMembersGroup(groupDetail.groupId as string),
      ])
      dispatch(
        setDetailGroup({
          ...ref.data.data,
          members: response.data.data.items,
        }),
      )
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || 'Có lỗi xảy ra',
          type: 'error',
          show: true,
        }),
      )
    } finally {
    }
  }

  const writerInfoPost = () => {
    const groupInfo = myGroups?.items?.find((el: any) => el.groupId == postData.contextId)
    return (
      <div className="flex gap-2 items-center">
        <div className="relative">
          <Avatar sx={{ width: 48, height: 48 }} alt="" src={groupInfo?.bannerUrl}>
            {groupInfo?.groupName?.substring(0, 1)}
          </Avatar>
          <div className="absolute bottom-0 right-0 border-2 rounded-full border-white ">
            <Avatar sx={{ width: 24, height: 24 }} alt="" src={postData?.avatarUrl}>
              {postData?.writer?.substring(0, 1)}
            </Avatar>
          </div>
        </div>
        <div>
          <div className="font-inter-700 text-16-24 text-black">{groupInfo?.groupName}</div>
          <div className="flex gap-2 items-center pt-1">
            <div className="text-12-16 font-inter-400">{postData?.writer}</div>
            <CreatedTime createdTime={postData?.postAt} />
          </div>
        </div>
      </div>
    )
  }

  useEffect(() => {
    document.addEventListener('click', onClickOutside)
    return () => {
      document.removeEventListener('click', onClickOutside)
    }
  }, [ref])
  return (
    <div ref={ref} className="w-full relative flex justify-between items-center">
      {isOpen && (
        <div
          style={{
            boxShadow: '0px 4px 4px 0px #00000040',
          }}
          className={clsx('top-[40px] right-2 absolute w-auto bg-white rounded px-3 py-3 z-[45]')}
        >
          <div className="flex flex-col">
            {displayOptions?.map((option: any, index: number) => (
              <div key={index}>
                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    handleSelectOptions(option, option.id)
                  }}
                  className="cursor-pointer hover:bg-[#F5F5F5] h-7 text-14-20 flex justify-between p-1 items-center"
                >
                  <div
                    className={`line-clamp-1 ${option?.type == 'categoryIds' ? 'font-inter-700' : 'font-inter-400'}`}
                  >
                    {option.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {isGroupPost ? (
        <div className="flex gap-2 items-center">
          <div className="relative">
            <Avatar sx={{ width: 48, height: 48 }} alt="" src={postData?.avatarUrl}>
              {postData?.writer?.substring(0, 1)}
            </Avatar>
          </div>
          <div>
            <div className="font-inter-700 text-16-24 text-black">{postData?.writer}</div>
            <div className="flex gap-2 items-center pt-1">
              <CreatedTime createdTime={postData?.postAt} />
            </div>
          </div>
        </div>
      ) : (
        <>{writerInfoPost()} </>
      )}
      {hiddenAction ? (
        <></>
      ) : (
        <button onClick={handleClick}>
          <MoreHorizIcon
            style={{
              color: '#061C3D',
            }}
          />
        </button>
      )}

      <CreatedPostPopup modal={modal} title={'Chỉnh sửa bài viết'} handleClose={handleClose} />
      <DialogCommon
        showCloseIcon
        handleClose={() => {
          setShowPopUp({})
        }}
        noBg
        open={showPopUp?.open}
        titleCustom={
          <div className="flex justify-center items-center flex-col">
            <Image
              src={IcBirdError.src}
              className="md:h-[150px] md:w-[150px] h-[90px] w-[90px]"
              alt=""
              width={90}
              height={90}
            />
          </div>
        }
        footer={
          <div className="flex flex-row gap-3 justify-center items-center">
            <div className="">
              <ButtonCommon
                bgOnHover="#049342"
                onClick={() => setShowPopUp({})}
                size="l"
                buttonType="primary"
                title="Hủy"
                disabled={false}
              />
            </div>
            <div className="">
              <ButtonCommon
                bgOnHover="#FD7D9E"
                onClick={onSuccess}
                size="l"
                buttonType={'secondary'}
                title={'Xác nhận'}
                disabled={false}
              />
            </div>
          </div>
        }
      >
        <div className="flex flex-col items-center py-6">
          <p className="font-inter-700 md:text-24-32 text-14-20 text-center">{showPopUp.content}</p>
        </div>
      </DialogCommon>
    </div>
  )
}

export default PostHeader
