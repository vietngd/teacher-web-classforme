import { isEmpty } from '@mfc/helpers/utils/common'
import { useAppSelector } from '@mfc/redux/hooks'
import CommunityFeeds from './CommunityFeeds'
import CommunityMenu from './CommunityMenu'
import EmptyGroups from './EmptyGroups'
import MaxContentCommunity from './MaxContentCommunity'

import { getPostDetail, getPostList } from '@mfc/helpers/api/community'
import { setToast } from '@mfc/redux/slices/common'
import { setPostDetail, setPostIdUpdate } from '@mfc/redux/slices/community'
import { useEffect, useState, useCallback } from 'react'
import { useDispatch } from 'react-redux'

const NewFeedPage = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const { postIdUpdate } = useAppSelector((state) => state.community)

  const dispatch = useDispatch()
  const [postList, setPostList] = useState<any[]>([])

  const fetPostList = async (page = 0, pageSize = 20) => {
    setLoading(true)
    try {
      const ref = await getPostList({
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
      fetPostList(currentPage + 1)
    }
  }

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

  useEffect(() => {
    if (!isEmpty(postIdUpdate)) {
      fetDetailPost()
    }
  }, [postIdUpdate])

  useEffect(() => {
    fetPostList()
  }, [])

  return (
    <div className="flex">
      <CommunityMenu />
      <MaxContentCommunity classes={'max-w-[852px]'}>
        {!isEmpty(postList) ? (
          <>
            <div className="text-[#454545] text-12-16 font-inter-700 pb-2 pt-6">HOẠT ĐỘNG GẦN ĐÂY</div>
            <CommunityFeeds
              fetchMorePosts={fetchMorePosts}
              hasMore={hasMore}
              isGroupPost={false}
              loading={loading}
              hiddenAction
              postList={postList}
            />
          </>
        ) : (
          <EmptyGroups />
        )}
      </MaxContentCommunity>
    </div>
  )
}

export default NewFeedPage
