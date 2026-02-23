import axios from 'axios'
import { InputAdornment, TextField } from '@mui/material'
import { Fragment, useEffect, useRef, useState } from 'react'
import IcSearchBox from '@mfc/assests/icons/ic_search.svg'
// import ic_new_feed from '@mfc/assests/icons/community/ic_new_feed.svg'
// import ic_group from '@mfc/assests/icons/community/ic_group.svg'
import clsx from 'clsx'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { getListGroups } from '@mfc/helpers/api/community'
import { isEmpty } from '@mfc/helpers/utils/common'
import { setMyGroups } from '@mfc/redux/slices/community'
import { useAppDispatch } from '@mfc/redux/hooks'
import { IconGroup, IconNewFeed } from '../common/Icons'

let cancelToken: any

const CommunityMenu = () => {
  const router = useRouter()
  const { pathname } = router
  const { id } = router.query
  const dispatch = useAppDispatch()
  const textFieldRef = useRef<HTMLInputElement>(null)
  const [search, setSearch] = useState<string>('')
  const [searchGroupResult, setSearchGroupResult] = useState<any>({})

  const fetchGroups = async () => {
    try {
      let params: any = { page: 0, size: 500 }
      if (!isEmpty(search.trim())) params = { ...params, groupName: search.trim() }
      if (typeof cancelToken != typeof undefined) {
        cancelToken.cancel('request canceled')
      }
      cancelToken = axios.CancelToken.source()
      const res: any = await getListGroups(params, {
        cancelToken: cancelToken.token,
      })
      if (res.data?.data) {
        setSearchGroupResult(res.data?.data)
        if (isEmpty(search.trim())) dispatch(setMyGroups(res.data?.data)) // detect status empty group
      }
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    fetchGroups()
  }, [search])

  const renderSearchInput = () => {
    return (
      <TextField
        size="small"
        value={search}
        onChange={(e: any) => {
          setSearch(e?.target?.value)
        }}
        placeholder={`Tìm kiếm nhóm`}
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
              <img src={IcSearchBox.src} alt="" />
            </InputAdornment>
          ),
        }}
        onClick={(e) => {
          e.stopPropagation()
        }}
      />
    )
  }
  const renderDivider = () => {
    return (
      <div className="px-6">
        <div className="w-full h-[1px] bg-[#F5F5F5]" />
      </div>
    )
  }
  const renderGroupItem = (item: any) => {
    const isActived = `${id}` === `${item.groupId}`
    return (
      <div
        className={clsx('py-1 px-6 flex items-center gap-2 cursor-pointer', isActived ? 'bg-[#ECF3FF]' : 'bg-white')}
        onClick={() => router.push(`/account/community/group/${item.groupId}`)}
      >
        {item?.bannerUrl &&
          <Image
            src={item?.bannerUrl}
            width={56}
            height={56}
            className="w-[56px] h-[56px] rounded-full object-cover"
            alt=""
          />
        }
        <div className="flex flex-col">
          <p className={clsx('text-14-20 font-inter-500', isActived ? 'text-[#252EAE]' : 'text-black')}>
            {item.groupName} {`(${item.quantityMembers} thành viên)`}
          </p>
        </div>
      </div>
    )
  }
  return (
    <div
      className={clsx(
        'w-[384px] min-w-[384px] h-[calc(100svh_-_120px)] min-h-[calc(100svh_-_120px)] lg:h-[calc(100svh_-_148px)] lg:min-h-[calc(100svh_-_148px)]',
        'sticky top-[120px] lg:top-[148px] bg-white overflow-auto py-4 flex flex-col gap-4',
      )}
    >
      <div className="px-6">{renderSearchInput()}</div>
      <div className="flex flex-col gap-2">
        {[
          { name: 'Bảng tin tức cộng đồng', url: '/account/community' },
          { name: 'Nhóm của tôi', url: '/account/community/group' },
        ].map((el: any, idx: number) => {
          const isActived = pathname === el.url
          const color = isActived ? '#252EAE' : '#000'
          return (
            <div
              key={idx}
              className={clsx(
                'px-6 py-2 flex items-center gap-2 cursor-pointer',
                isActived ? 'bg-[#ECF3FF] text-[#252EAE]' : 'bg-white text-black',
              )}
              onClick={() => router.push(el.url)}
            >
              {/* <Image src={el.icon} width={24} height={24} alt="" /> */}
              {el.url.includes('/group') ? <IconGroup color={color} /> : <IconNewFeed color={color} />}
              <p className="text-16-24 font-inter-500">{el.name}</p>
            </div>
          )
        })}
      </div>
      {/* {renderDivider()}
      <div>
        <p className="text-12-16 font-inter-500 text-black mb-4 px-6">TRUY CẬP GẦN ĐÂY</p>
        <div className="flex flex-col gap-4">
          {myGroups
            .filter((v: any, idx: number) => idx < 3)
            .map((el: any, idx: number) => {
              return <Fragment key={idx}>{renderGroupItem(el)}</Fragment>
            })}
        </div>
      </div> */}
      {!isEmpty(searchGroupResult?.items) && (
        <>
          {renderDivider()}
          <div>
            <p className="text-12-16 font-inter-500 text-black mb-4 px-6">NHÓM CỦA TÔI</p>
            <div className="flex flex-col gap-4">
              {searchGroupResult?.items.map((el: any, idx: number) => {
                return <Fragment key={idx}>{renderGroupItem(el)}</Fragment>
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
export default CommunityMenu
