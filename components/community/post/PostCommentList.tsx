import { isEmpty } from "@mfc/helpers/utils/common";
import { useState } from "react";
import { useDispatch } from "react-redux";
import Reply from "./Reply";
import DetailPostPopup from "./post-dialog/DetailPostPopup";

const PostCommentList = (props: any) => {
  const dispatch = useDispatch();
  const { postData, isGroupPost } = props;
  const [modal, setModal] = useState<any>({
    open: false,
  });

  const handleClose = () => {
    setModal({
      open: false,
    });
  };
  return (
    <div className="w-full">
      <div>
        {!isEmpty(postData?.noComments) && postData?.noComments > 2 && (
          <button
            onClick={() => {
              setModal({
                open: true,
                data: postData,
              });
            }}
          >
            <div className="text-[#6D6D6D] font-inter-700 text-14-20 cursor-pointer pb-4">
              Xem thêm bình luận
            </div>
          </button>
        )}
        <div>
          {!isEmpty(postData.newestComments) && (
            <Reply
              isHideLine
              comments={postData.newestComments}
              postData={postData}
            />
          )}
        </div>
      </div>
      {modal?.open && (
        <DetailPostPopup
          isGroupPost={isGroupPost}
          modal={modal}
          title={"Chi tiết bài viết"}
          handleClose={handleClose}
        />
      )}
    </div>
  );
};

export default PostCommentList;
