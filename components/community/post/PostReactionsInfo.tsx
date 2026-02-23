import { useState } from "react";
import CommentInfo from "./CommentInfo";
import MyReactions from "./MyReactions";
import ReactionsOverlay from "./ReactionsOverlay";
import DetailPostPopup from "./post-dialog/DetailPostPopup";

const PostReactionsInfo = (props: any) => {
  const [modal, setModal] = useState<any>({
    open: false,
  });

  const handleClose = () => {
    setModal({
      open: false,
    });
  };
  const { postData } = props;

  return (
    <div className="w-full">
      <div className="flex w-full justify-between">
        <ReactionsOverlay postData={postData} />
        <div className="flex gap-2">
          <MyReactions reactions={postData?.reactions} />
          <button
          // onClick={() => {
          //   setModal({
          //     open: true,
          //     data: postData,
          //   })
          // }}
          >
            <CommentInfo
              title={`${
                postData?.noComments > 0
                  ? `Bình luận ${postData?.noComments}`
                  : "Chưa có bình luận"
              }`}
              reactions={postData?.reactions}
            />
          </button>
        </div>
      </div>
      {modal?.open && (
        <DetailPostPopup
          modal={modal}
          title={"Chi tiết bài viết"}
          handleClose={handleClose}
        />
      )}
    </div>
  );
};

export default PostReactionsInfo;
