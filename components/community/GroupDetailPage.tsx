import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { isEmpty } from '@mfc/helpers/utils/common'
import {
  getDetailInfoGroup,
  getDetailMembersGroup,
  getPostListInGroup,
  getMyPostList,
  getPostDetail,
} from '@mfc/helpers/api/community'
import { setToast } from '@mfc/redux/slices/common'
import { setDetailGroup, setPostDetail, setPostIdUpdate } from '@mfc/redux/slices/community'
import { useAppSelector } from '@mfc/redux/hooks'
import BannerGroupDetail from './BannerGroupDetail'
import CommunityFeeds from './CommunityFeeds'
import CommunityMenu from './CommunityMenu'
import MaxContentCommunity from './MaxContentCommunity'
import MembersOfCommunity from './MembersOfCommunity'
import RightSidebarCommunity from './RightSidebarCommunity'
import CreatePostAction from './post/CreatePostAction'
import PopularPost from './post/PopularPost'

export interface GroupProps {
  groupId: number | string
  groupName: string
  bannerUrl: string
  quantityMembers: number
  description: string
  members: any[]
  postPined?: any[]
  contextId?: string
}

const GroupDetailPage = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const { postIdUpdate, groupDetail } = useAppSelector((state) => state.community)
  const { tab, id } = router.query

  const [postList, setPostList] = useState<any[]>([])
  const [currentPage, setCurrentPage] = useState(0)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(false)

  const getDetailGroup = async () => {
    setLoading(true)
    try {
      const [ref, response] = await Promise.all([getDetailInfoGroup(id as string), getDetailMembersGroup(id as string)])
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
      setLoading(false)
    }
  }

  const fetchPosts = async (page = currentPage, pageSize = 20) => {
    setLoading(true)
    try {
      const ref = await getPostListInGroup(id as string, {
        size: pageSize,
        page: page,
      })
      const newPosts = ref?.data?.data?.items || []
      const totalPostsAvailable = ref?.data?.data?.total || 0
      const allPosts = page > 0 ? [...postList, ...newPosts] : newPosts

      setPostList(allPosts)
      setHasMore(totalPostsAvailable > allPosts.length)
      setCurrentPage(page)
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || 'Có lỗi xảy ra',
          type: 'error',
          show: true,
        }),
      )
    } finally {
      setLoading(false)
    }
  }

  const fetchMorePosts = () => {
    if (hasMore && !loading) {
      fetchPosts(currentPage + 1)
    }
  }

  const fetMyPostList = async (page = currentPage, pageSize = 20) => {
    setLoading(true)
    try {
      const ref = await getMyPostList(id as string, {
        size: pageSize,
        page: page,
      })
      const newPosts = ref?.data?.data?.items || []
      const totalPostsAvailable = ref?.data?.data?.total || 0
      const allPosts = page > 0 ? [...postList, ...newPosts] : newPosts

      setPostList(allPosts)
      setHasMore(totalPostsAvailable > allPosts.length)
      setCurrentPage(page)
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || 'Có lỗi xảy ra',
          type: 'error',
          show: true,
        }),
      )
    } finally {
      setLoading(false)
    }
  }

  const fetchMoreMyPosts = () => {
    if (hasMore && !loading) {
      fetMyPostList(currentPage + 1) // Fetch the next page
    }
  }

  useEffect(() => {
    if (id) {
      setPostList([])
      setCurrentPage(0)
      if (tab === 'my_post') {
        fetMyPostList(0) // Fetch the first page initially
      } else if (tab === 'feeds' || isEmpty(tab)) {
        fetchPosts(0) // Fetch the first page initially
      } else if (tab === 'popular') {
        setPostList(groupDetail?.postPined || [])
      }
    }
  }, [id, tab])

  useEffect(() => {
    if (id) {
      getDetailGroup()
    }
  }, [id])

  useEffect(() => {
    if (!isEmpty(postIdUpdate)) {
      const fetDetailPost = async () => {
        try {
          const ref = await getPostDetail(postIdUpdate)
          if (ref?.data?.data) {
            dispatch(setPostDetail({ ...ref?.data?.data }))
            setPostList((before) => before.map((el) => (el.postId === postIdUpdate ? { ...ref.data.data } : el)))
          }
          dispatch(setPostIdUpdate(null))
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
      fetDetailPost()
    }
  }, [postIdUpdate])

  const getContentGroupFeeds = () => {
    switch (tab) {
      case 'feeds':
        return (
          <div className="pt-4 flex gap-4 items-start h-full">
            <div className="flex-1 flex flex-col gap-2 h-full">
              <CreatePostAction fetPostListInGroup={fetchPosts} />
              {!isEmpty(groupDetail?.postPined) && <PopularPost />}
              <CommunityFeeds
                loading={loading}
                postList={postList}
                isGroupPost
                fetchMorePosts={fetchMorePosts}
                hasMore={hasMore}
              />
            </div>
            <RightSidebarCommunity />
          </div>
        )
      case 'popular':
        return (
          <div className="pt-4 flex gap-4 items-start h-full">
            <div className="flex-1 flex flex-col gap-2 h-full">
              <PopularPost />
              <CommunityFeeds loading={loading} postList={groupDetail?.postPined || []} isGroupPost />
            </div>
            <RightSidebarCommunity />
          </div>
        )
      case 'my_post':
        return (
          <div className="pt-4 flex gap-4 items-start h-full">
            <div className="flex-1 flex flex-col gap-2 h-full">
              <CommunityFeeds
                loading={loading}
                postList={postList}
                isGroupPost
                fetchMorePosts={fetchMoreMyPosts}
                hasMore={hasMore}
              />
            </div>
            <RightSidebarCommunity />
          </div>
        )
      case 'members':
        return (
          <div className="pt-4">
            <MembersOfCommunity />
          </div>
        )
      default:
        return (
          <div className="pt-4 flex gap-4 items-start h-full">
            <div className="flex-1 flex flex-col gap-2 h-full">
              <CreatePostAction fetPostListInGroup={fetchPosts} />
              {!isEmpty(groupDetail?.postPined) && <PopularPost />}
              <CommunityFeeds
                loading={loading}
                postList={postList}
                isGroupPost
                fetchMorePosts={fetchMorePosts}
                hasMore={hasMore}
              />
            </div>
            <RightSidebarCommunity />
          </div>
        )
    }
  }

  return (
    <div className="flex">
      <CommunityMenu />
      <div className="w-full h-full">
        <div className="bg-white">
          <BannerGroupDetail />
        </div>
        <MaxContentCommunity>{getContentGroupFeeds()}</MaxContentCommunity>
      </div>
    </div>
  )
}

export default GroupDetailPage
