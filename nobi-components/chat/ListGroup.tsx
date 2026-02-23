import React, { useEffect, useRef, useState } from 'react'
import ChatItem, { IChat } from '@mfc/nobi-components/chat/ChatItem'
import Image from 'next/image'
import IcSearch from '@mfc/assests/icons/chat/ic_search.svg'
import IcLaptop from '@mfc/assests/icons/chat/ic_laptop.svg'
import IcGroup from '@mfc/assests/icons/chat/ic_group.svg'
import IcSupport from '@mfc/assests/icons/chat/ic_support.svg'
import { useGetGroups } from '@mfc/nobi-hooks/chat/useGetGroups'
import { ChatGroup } from '@mfc/helpers/interfaces/chat'
import GroupsEmpty from '@mfc/nobi-components/chat/GroupsEmpty'
import { CHAT_STATUS_TABS, CHAT_TYPE, CHAT_TYPE_LABEL } from '@mfc/helpers/constants/constants'
import { IconButton, InputAdornment, TextField } from '@mui/material'
import IcClose from '@mfc/assests/icons/ic_close_x.svg'
import { useSearchGroups } from '@mfc/nobi-hooks/chat/useSearchGroups'
import { debounce, isEmpty } from '@mfc/helpers/utils/common'
import SuggestionsChat from '@mfc/nobi-components/chat/SuggestionsChat'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/router'
import { useCreateGroup } from '@mfc/nobi-hooks/chat/useCreateGroup'

let cancelToken: any

interface Props {
  socket: any
  groupSelectedId?: number
  groups: Array<ChatGroup>
  setGroupSelected: Function
  setGroups: Function
  handleRefreshGroups: Function
  selectedType: string
  setSelectedType: Function
  hiddenGroupChat: boolean
  getMemberOnlineAsync: Function
  selectedTab: string
  setSelectedTab: Function
}

const ListGroupChat = ({
  getMemberOnlineAsync,
  socket,
  selectedTab,
  setSelectedTab,
  groups,
  groupSelectedId,
  setGroups,
  setGroupSelected,
  handleRefreshGroups,
  selectedType,
  setSelectedType,
  hiddenGroupChat,
}: Props) => {
  const router = useRouter()
  const t = useTranslations()
  const [requestGroups] = useGetGroups()
  const [requestSearchGroups] = useSearchGroups()
  const listGroupRef: any = useRef(null)
  const [requestCreateGroup] = useCreateGroup()
  // const [selectedTab, setSelectedTab] = useState<string>(CHAT_STATUS_TABS.ALL);
  const [showSearch, setShowSearch] = useState<boolean>(false)
  const [searchTerm, setSearchTerm] = useState<any>({
    term: '',
    page: 0,
    size: 50,
  })
  const [searchResult, setSearchResult] = useState<any>()
  const searchRef = useRef<HTMLInputElement>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [hasMoreGroups, setHasMoreGroups] = useState<any>(null)
  const { uai } = router.query

  const fetchGroups = async (selectedType?: string, selectedTab?: string, lastId?: number, group?: any) => {
    setHasMoreGroups(null)

    let params = {}
    if (selectedType) {
      params = { ...params, type: selectedType }
    }
    if (lastId) {
      params = { ...params, lastId: lastId }
    }
    if (selectedTab === CHAT_STATUS_TABS.UNREAD) {
      params = { ...params, isUnread: true }
    }
    if (selectedTab === CHAT_STATUS_TABS.ARCHIVE) {
      params = { ...params, status: 'ARCHIVED' }
    }
    console.log('-----1-------', params)
    requestGroups(
      params,
      cancelToken,
      setLoading,
      (res: any) => {
        let arr = []
        const length = res?.items?.length
        let groupData: Array<ChatGroup> = res.items ?? []
        setHasMoreGroups(length === 20 ? res.items[length - 1].lastMessageId : null)
        if (group) {
          arr = lastId ? [group, ...groups, ...groupData] : [group, ...groupData]
        } else {
          arr = lastId ? [...groups, ...groupData] : [...groupData]
        }
        setGroups([...new Map([...arr].map((item) => [item['id'], item])).values()])
        getMemberOnlineAsync([...new Map([...arr].map((item) => [item['id'], item])).values()])
      },
      (error: any) => {}
    ).then((r) => {})
  }

  //------------load-more------------
  const handleScroll = () => {
    const container = listGroupRef.current

    if (container) {
      const scrollTop = container.scrollTop
      const scrollHeight = container.scrollHeight
      const clientHeight = container.clientHeight

      if (scrollTop === scrollHeight - clientHeight && !loading) {
        // Load more data when scrolling to the top of the container
        if (hasMoreGroups) {
          fetchGroups(selectedType, selectedTab, hasMoreGroups).then((r) => {})
        }
      }
    }
  }

  useEffect(() => {
    const container = listGroupRef.current
    // Attach the handleScroll function to the scroll event of the container
    if (container) {
      container.addEventListener('scroll', handleScroll)
    }

    // Detach the event listener when the component is unmounted
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll)
      }
    }
  }, [loading, hasMoreGroups]) // Reattach the event listener when loading changes
  //------------load-more------------

  const fetchSearch = async (selectedType?: string, selectedTab?: string, searchTerm?: any) => {
    let params = searchTerm
    if (selectedType) {
      params = { ...params, type: selectedType }
    }
    if (selectedTab === CHAT_STATUS_TABS.UNREAD) {
      params = { ...params, isUnread: true }
    }
    if (selectedTab === CHAT_STATUS_TABS.ARCHIVE) {
      params = { ...params, status: 'ARCHIVED' }
    }
    await requestSearchGroups(
      params,
      (res: any) => {
        setSearchResult(res)
      },
      () => {}
    )
  }

  const handleChangeSearch = debounce((e: any) => {
    setSearchTerm({
      term: e?.target?.value?.trim() || '',
      page: 0,
      size: 50,
    })
  }, 300)

  const onResetSearch = (group?: any) => {
    if (searchRef.current) {
      searchRef.current.value = ''
    }
    setShowSearch(false)
    setSearchTerm({
      ...searchTerm,
      term: '',
      page: 0,
      size: 50,
    })
    fetchGroups(selectedType, selectedTab, undefined, group).then((r) => {})
  }

  const onSelectTab = (value: string) => {
    setGroupSelected(null)
    setSelectedTab(value)
    if (showSearch) {
      fetchSearch(selectedType, value, searchTerm).then((r) => {})
      return
    }
    fetchGroups(selectedType, value).then((r) => {})
  }

  const onSelectedType = (value: string) => {
    setGroupSelected(null)
    setSelectedType(value)
    if (showSearch) {
      fetchSearch(value, selectedTab, searchTerm).then((r) => {})
      return
    }
    fetchGroups(value, selectedTab).then((r) => {})
  }

  // useEffect(() => {
  //   fetchGroups(selectedType, selectedTab).then((r) => {})
  // }, [])

  useEffect(() => {
    async function handleStartChat(_uai: string) {
      const newGroup = await requestCreateGroup(_uai, null)
      // const groupId = newGroup?.id
      setGroupSelected(newGroup)
      setSelectedType(CHAT_TYPE.P2P)
      await fetchGroups(CHAT_TYPE.P2P, selectedTab, undefined).then((r) => {})
      // router.push('/account/chat')
      const cloneQuery: any = { ...router.query }
      delete cloneQuery.uai
      router.replace({
        query: { ...cloneQuery },
      })
    }
    if (uai) {
      handleStartChat(uai as string)
    } else {
      fetchGroups(selectedType, selectedTab).then((r) => {})
    }
  }, [uai, selectedType, selectedTab])

  //3' check member online
  useEffect(() => {
    let interval: any = null
    interval = setInterval(() => {
      // fetchGroups(selectedType, selectedTab).then(r => {
      // });
      getMemberOnlineAsync(groups)
    }, 3000 * 60)

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [selectedType, selectedTab])
  //3' check member online

  useEffect(() => {
    if (!loading && !isEmpty(searchTerm?.term)) {
      fetchSearch(selectedType, selectedTab, searchTerm).then((r) => {})
    }
    // eslint-disable-next-line
  }, [searchTerm])

  return (
    <div className={`flex flex-col w-full h-full lg:w-[334px]  ${hiddenGroupChat ? 'mobile-none' : ''}`}>
      {/*Tab controller*/}
      {showSearch ? (
        <div className="flex px-5 py-1 border-b h-[48px] border-b-Neutral-Gray-4">
          <TextField
            ref={searchRef}
            // value={term}
            margin="normal"
            size="small"
            required={false}
            disabled={false}
            fullWidth
            autoFocus
            onChange={(e: any) => handleChangeSearch(e)}
            onKeyDown={(e: any) => {
              if (e.key === 'Enter') fetchSearch(selectedType, selectedTab, searchTerm).then((r) => {})
            }}
            sx={{
              mt: 0,
              mb: 0,
              fieldset: {
                border: 'none !important',
              },
              '&:hover fieldset': {
                border: 'none !important',
              },
              '.Mui-disabled:hover fieldset': {
                border: 'none !important',
              },
            }}
            className={`text-14-20 lg:text-16-24 mt-2 font-inter-400 flex-1`}
            InputProps={{
              startAdornment: (
                <InputAdornment style={{ cursor: 'pointer' }} position="start">
                  <IconButton
                    className={'hover:bg-transparent'}
                    aria-label="toggle password visibility"
                    onClick={() => {
                      fetchSearch(selectedType, selectedTab, searchTerm).then((r) => {})
                    }}
                    edge="start"
                  >
                    <Image
                      src={IcSearch.src}
                      alt=""
                      className={'cursor-pointer w-[24px] h-[24px]'}
                      width={24}
                      height={24}
                    />
                  </IconButton>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment style={{ cursor: 'pointer' }} position="end">
                  <IconButton
                    className={'hover:bg-transparent'}
                    aria-label="toggle password visibility"
                    onClick={() => {
                      onResetSearch()
                    }}
                    edge="end"
                  >
                    <Image
                      src={IcClose.src}
                      alt=""
                      className={'cursor-pointer w-[24px] h-[24px]'}
                      width={24}
                      height={24}
                    />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </div>
      ) : (
        <div className="flex flex-row justify-between px-5 h-[48px] lg:pt-[16px] pt-[8px] items-center border-b border-b-Neutral-Gray-4">
          {CHAT_STATUS_TABS.LIST.map((value: string, index: number) => {
            const isSelected: boolean = value == selectedTab
            return (
              <div className="relative cursor-pointer" key={index} onClick={() => onSelectTab(value)}>
                <p
                  className={`text-14-20 lg:text-16-24 ${
                    isSelected ? 'text-primary' : 'text-neutral-gray-2'
                  } font-inter-500 my-1`}
                  key={index}
                >
                  {t(value)}
                </p>
                {isSelected ? <div className="absolute w-full h-1 bg-primary -bottom-px"></div> : null}
              </div>
            )
          })}
          <Image
            src={IcSearch.src}
            alt=""
            width={24}
            height={24}
            className="my-1 cursor-pointer"
            onClick={() => setShowSearch(true)}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex flex-row mx-5 my-4 rounded border border-blueBorder">
          <div
            className={`${
              selectedType == CHAT_TYPE.P2P ? 'bg-[#ECF3FF]' : ''
            } flex cursor-pointer flex-row rounded-l-[4px] flex-1 justify-center items-center px-3 py-1 border-r-[0.5px] border-blueBorder`}
            onClick={() => onSelectedType(CHAT_TYPE.P2P)}
          >
            <Image src={IcLaptop.src} alt="" width={16} height={16} className="mr-2" />
            <span className="text-14-20 font-inter-400 tracking-[0.2px] whitespace-nowrap">{CHAT_TYPE_LABEL.P2P}</span>
          </div>
          <div
            className={`${
              selectedType == CHAT_TYPE.ROOM ? 'bg-[#ECF3FF]' : ''
            } flex cursor-pointer flex-row rounded-r-[4px] flex-1 justify-center items-center px-3 py-1 border-l-[0.5px] border-blueBorder`}
            onClick={() => onSelectedType(CHAT_TYPE.ROOM)}
          >
            <Image src={IcGroup.src} alt="" width={16} height={16} className="mr-2" />
            <span className="text-14-20 font-inter-400 tracking-[0.2px]">{CHAT_TYPE_LABEL.ROOM}</span>
          </div>
          <div
            className={`${
              selectedType == CHAT_TYPE.SUPPORT ? 'bg-[#ECF3FF]' : ''
            } flex cursor-pointer flex-row rounded-r-[4px] flex-1 justify-center items-center px-3 py-1 border-l-[1px] border-blueBorder`}
            onClick={() => onSelectedType(CHAT_TYPE.SUPPORT)}
          >
            <Image src={IcSupport.src} alt="" width={16} height={16} className="mr-2" />
            <span className="text-14-20 font-inter-400 tracking-[0.2px]">{CHAT_TYPE_LABEL.SUPPORT}</span>
          </div>
        </div>

        {/*Search Result*/}
        {!isEmpty(searchTerm?.term) && (
          <div className="flex flex-1 flex-col space-y-3 overflow-y-auto hidden-scroll-bar">
            <SuggestionsChat
              selectedType={selectedType}
              searchResult={searchResult}
              handleClearNotSeen={handleRefreshGroups}
              resetSearch={onResetSearch}
            />
          </div>
        )}

        {/*List Groups*/}
        {!loading && isEmpty(searchTerm?.term) && (
          <div ref={listGroupRef} className="flex flex-1 flex-col space-y-3 overflow-y-auto hidden-scroll-bar">
            {!isEmpty(groups) ? (
              (groups ?? []).map((item, index) => {
                let message: IChat = {
                  id: item.id,
                  name: item?.name,
                  latestMessage: item?.lastMsg?.content?.text || '',
                  time: item?.lastMsg?.createdAt || item?.createdAt,
                  type: item?.type,
                  members: item?.members || [],
                  refId: item?.refId || '',
                  lastMedias: item?.lastMsg?.content?.medias || [],
                  lastFiles: item?.lastMsg?.content?.files || [],
                  lastMessageId: item?.lastMessageId,
                  myLastSeen: item?.myLastSeen,
                  avatar: item?.avatar,
                }
                if (groups.length > 1 && selectedType == CHAT_TYPE.SUPPORT && item.id === -1) return null
                return (
                  <ChatItem
                    key={index}
                    message={message}
                    isSelected={groupSelectedId == item.id}
                    onSelectItem={(item) => setGroupSelected(item)}
                    fetchGroups={() => fetchGroups(selectedType, selectedTab)}
                    selectedTab={selectedTab}
                  />
                )
              })
            ) : (
              <>
                {selectedTab == CHAT_STATUS_TABS.UNREAD ? (
                  <GroupsEmpty title={t('IDS_READ_ALL_MESSAGES')} content={t('IDS_NOTIFY_NEW_MESSAGES')} />
                ) : selectedTab == CHAT_STATUS_TABS.ARCHIVE ? (
                  <GroupsEmpty title={t('IDS_NO_SEARCH_RESULTS')} content={t('IDS_SEARCH_AGAIN')} />
                ) : (
                  <div className="flex flex-1 flex-col justify-center items-center">
                    <GroupsEmpty
                      className="flex lg:hidden"
                      title={t('IDS_NO_CONVERSATIONS')}
                      showImg
                      content={t('IDS_SHARE_FEEDBACK')}
                    />
                    <GroupsEmpty
                      title={t('IDS_SHARE_FEEDBACK_CLASS_FOR_ME')}
                      content={''}
                      className={'hidden lg:flex'}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ListGroupChat
