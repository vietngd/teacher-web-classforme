import { detectLinkStr, isEmpty } from '@mfc/helpers/utils/common'
import ListImgPost from './post-dialog/ListImgPost'
import ViewMoreContent from '@mfc/components/common/v3/ViewMoreContent'

const PostContent = (props: any) => {
  const { postData, isGroupPost } = props
  return (
    <div className="w-full flex flex-col gap-4">
      <div>
        <ViewMoreContent
          numberOfLine={3}
          lineHeigth={20}
          classes="!text-14-20"
          moreTextClasses="!text-14-20"
          elementId={postData?.postId}
        >
          <div
            className="font-inter-400 text-14-20 text-black custom-content-post"
            dangerouslySetInnerHTML={{ __html: detectLinkStr(postData?.content) }}
          />
        </ViewMoreContent>
      </div>
      {!isEmpty(postData?.postMedias) && <ListImgPost isGroupPost={isGroupPost} postData={postData} list={postData.postMedias || []} />}
    </div>
  )
}

export default PostContent
