import React, { useEffect, useState } from 'react'
import ChatDetail from '@mfc/nobi-components/chat/ChatDetail'
import { useAppDispatch, useAppSelector } from '@mfc/redux/hooks'
import { getProfile } from '@mfc/helpers/api/account'
import { setProfile, setUsers } from '@mfc/redux/slices/common'
import { getSocketInstance } from '@mfc/helpers/utils/socket'
import { getCookie } from 'cookies-next'
import { isEmpty } from '@mfc/helpers/utils/common'
import { cacheUsersFromGroups, covnvertUserOnline, getConfigsChat } from '@mfc/helpers/utils/chat'
import { setNewMessage } from '@mfc/redux/slices/chat'
import { CACHE_USERS, CHAT_SDK_SOURCE, CHAT_STATUS_TABS, CHAT_TYPE, DOMAIN_URL } from '@mfc/helpers/constants/constants'
import { useReceiveMessage } from '@mfc/nobi-hooks/chat/useReceiveMessage'
import { ChatGroup } from '@mfc/helpers/interfaces/chat'
import ListGroupChat from '@mfc/nobi-components/chat/ListGroup'
import { useRefreshGroups } from '@mfc/nobi-hooks/chat/useRefreshGroups'
import MessageEmpty from './MessageEmpty'
import RightContent from './RightContent'
import { parse } from 'json-bigint'
import { useGetMemberOnlineStatus } from '@mfc/nobi-hooks/chat/useGetMemberOnlineStatus'
import { useGetGroupMemberDetail } from '@mfc/nobi-hooks/chat/useGetGroupMemberDetail'
import { useCreateGroup } from '@mfc/nobi-hooks/chat/useCreateGroup'

interface Props {
  source?: string
}

const Chat = ({ source }: Props) => {
  const commandChat = source === 'SCHOOL' ? 'cc' : 'cg'
  const commandSeen = source !== 'SCHOOL' ? 'gs' : 'cs'

  const [requestCreateGroup] = useCreateGroup()

  const { newMessage } = useAppSelector((state) => state.chat)
  const dispatch = useAppDispatch()
  const { users, profile } = useAppSelector((state) => state.common)

  const [handleReceiveMessage] = useReceiveMessage()
  const [requestRefreshGroups] = useRefreshGroups()
  const [requestGetMemberOnline] = useGetMemberOnlineStatus()
  const [requestGetGroupMemberDetail] = useGetGroupMemberDetail()

  const [socket, setSocket] = useState<any>(null)
  const [groupSelected, setGroupSelected] = useState<ChatGroup | null>(null)
  const [groups, setGroups] = useState<Array<ChatGroup>>([])
  const [isListAttachment, setIsListAttachment] = useState<boolean>(false)

  const [selectedType, setSelectedType] = useState<string>(CHAT_TYPE.ROOM)
  const [selectedTab, setSelectedTab] = useState<string>(CHAT_STATUS_TABS.ALL)

  ////-----------Mobile---------------
  //danh cho mobile - step = 1 => open khoa hoc, step = 2 open danh sach list file
  const [stepRightContent, setStepRightContent] = useState<any>(null)
  ///--------------Mobile-----------

  const fetchProfile = async () => {
    try {
      const res: any = await getProfile()
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data))
      }
    } catch (error: any) {}
  }

  const getMemberOnlineAsync = (listGroups: Array<any>) => {
    cacheUsersFromGroups(listGroups, users, (value: any) => {
      let uais: Array<string> = (value ?? []).map((item: any) => item.uai) ?? []
      let newUsers = [...value]
      requestGetMemberOnline(
        uais,
        (response: any) => {
          newUsers = [...covnvertUserOnline(value, response)]
        },
        () => {}
      ).then((r) => {
        dispatch(setUsers([...newUsers]))
      })
    })
  }

  const startChat = async (id: string) => {
    const newGroup = await requestCreateGroup(id, null)
    id = newGroup?.id
    handleRefreshGroups(newGroup, id)
    if (socket) {
      socket?.emit(commandChat, {
        groupId: id,
      })
    }
  }

  const handleTokenActive = (token: string) => {
    fetchProfile().then((r) => {})
    setSocket(getSocketInstance(token))
  }

  const openListAttachmentByGroup = () => {
    setIsListAttachment(true)
    setStepRightContent(2)
  }
  const closeListAttachmentByGroup = () => {
    setIsListAttachment(false)
    setStepRightContent(null)
  }

  const handleRefreshGroups = (newGroup: ChatGroup, removeDraftId?: string) => {
    requestRefreshGroups(socket, commandSeen, newGroup, groups, setGroupSelected, setGroups, removeDraftId).then(
      (r) => {}
    )
  }

  useEffect(() => {
    if (source) localStorage.setItem(CHAT_SDK_SOURCE, source)
  }, [source])

  //-------------------Socket Instance---------------------------
  useEffect(() => {
    if (!localStorage.getItem(CACHE_USERS)) {
      localStorage.setItem(CACHE_USERS, JSON.stringify([]))
    }
    const tokenKey = getConfigsChat(source as string)?.tokenKey || 'token'
    let token: string = getCookie(tokenKey, { domain: DOMAIN_URL }) as string
    let interval: any = null
    if (isEmpty(token)) {
      interval = setInterval(() => {
        const newToken = getCookie(tokenKey, { domain: DOMAIN_URL }) as string

        if (!isEmpty(newToken)) {
          handleTokenActive(newToken)
          clearInterval(interval)
        }
      }, 200)
      return
    } else {
      handleTokenActive(token)
    }
    return () => {
      if (socket) socket.disconnect()
      setSocket(null)
      if (interval) clearInterval(interval)
    }
    // eslint-disable-next-line
  }, [])
  //------------------Set Message To Local When Socket Response---------------
  useEffect(() => {
    if (socket) {
      socket?.on(commandChat, (message: any) => {
        let _newMsg = {
          ...message,
          groupId: parse(message.groupId.toString()),
          id: parse(message.id.toString()),
        }
        dispatch(setNewMessage(_newMsg))
      })
      socket?.on('react', (message: any) => {
        // dispatch(setNewMessage(message));
      })
      socket?.on('bigintData', (message: any) => {
        // dispatch(setNewMessage(message));
      })
    }
    return () => {
      dispatch(setNewMessage({}))
    }
    // eslint-disable-next-line
  }, [socket])

  //--------------------Set Groups Chat Again When Have NewMessage---------------------
  useEffect(() => {
    handleReceiveMessage(
      socket,
      newMessage,
      groupSelected?.id,
      commandSeen,
      groups,
      setGroups,
      selectedType,
      selectedTab,
      (list: Array<any>) => getMemberOnlineAsync(list)
    ).then((r) => {})
  }, [newMessage])

  ///--------------Mobile-------------
  const onBackListGroupMobile = () => {
    setGroupSelected(null)
    setStepRightContent(null)
  }
  const onStepMessageMobile = (step: any) => {
    if (step == 2) {
      openListAttachmentByGroup()
      return
    }
    setStepRightContent(step)
  }
  ///--------------Mobile-------------

  return (
    <div className="flex flex-1 flex-row bg-greyBackground">
      <ListGroupChat
        socket={socket}
        getMemberOnlineAsync={getMemberOnlineAsync}
        groups={groups}
        hiddenGroupChat={groupSelected != null}
        setGroups={setGroups}
        groupSelectedId={groupSelected?.id}
        handleRefreshGroups={handleRefreshGroups}
        setSelectedType={setSelectedType}
        selectedType={selectedType}
        setSelectedTab={setSelectedTab}
        selectedTab={selectedTab}
        setGroupSelected={(it: any) => {
          if (it) {
            handleRefreshGroups(it)
            getMemberOnlineAsync([it])
            if (groupSelected?.id !== it?.id) {
              closeListAttachmentByGroup()
            }
            return
          }
          setGroupSelected(null)
        }}
      />
      {!groupSelected && (
        <div className="hidden lg:flex flex-1 flex-col ">
          <MessageEmpty isTitle isBorder />
        </div>
      )}
      {groupSelected && (
        <ChatDetail
          hiddenChatMessage={groupSelected == null || stepRightContent !== null}
          socket={socket}
          source={source}
          groupSelected={groupSelected}
          handleRefreshGroups={handleRefreshGroups}
          openListAttachmentByGroup={openListAttachmentByGroup}
          onStepMessageMobile={onStepMessageMobile}
          onBackListGroupMobile={onBackListGroupMobile}
          setGroupSelected={(it: any) => {
            startChat(it?.uai)
          }}
        />
      )}
      {groupSelected && (
        <RightContent
          isListAttachment={isListAttachment}
          groupSelected={groupSelected}
          closeListAttachmentByGroup={closeListAttachmentByGroup}
          hiddenGroupChat={groupSelected == null || stepRightContent == null}
          onStepMessageMobile={onStepMessageMobile}
          stepRightContent={stepRightContent}
        />
      )}
    </div>
  )
}
export default Chat
