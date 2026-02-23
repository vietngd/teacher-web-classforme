import React, { useRef, useCallback } from 'react'
import Post from './post/Post'
import { isEmpty } from '@mfc/helpers/utils/common'

interface CommunityFeedsProps {
  isGroupPost?: boolean
  postList: any[]
  loading?: boolean
  hiddenAction?: boolean
  fetchMorePosts?: () => void
  hasMore?: boolean
}

const CommunityFeeds = ({
  isGroupPost,
  postList,
  loading,
  hiddenAction,
  fetchMorePosts,
  hasMore,
}: CommunityFeedsProps) => {
  const observer = useRef<IntersectionObserver | null>(null)
  const lastPostElementRef = useCallback(
    (node: any) => {
      if (loading) return
      if (observer.current) observer.current.disconnect()
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && fetchMorePosts) {
          fetchMorePosts()
        }
      })
      if (node) observer.current.observe(node)
    },
    [loading, hasMore, fetchMorePosts],
  )

  return (
    <div className="w-full flex flex-col gap-4 pb-4">
      {postList.map((post, index) => (
        <div key={post.postId} ref={index + 1 === postList.length ? lastPostElementRef : null}>
          <Post hiddenAction={hiddenAction} postData={post} isGroupPost={isGroupPost} />
        </div>
      ))}
    </div>
  )
}

export default CommunityFeeds
