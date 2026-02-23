import { useRouter } from "next/router";
import DeleteAccount from "./DeleteAccount";
import EditProfile from "./EditProfile";

const Profile = () => {
  const router = useRouter();
  const { type } = router.query;
  const getComponent = () => {
    switch (type) {
      case "delete_account":
        return <DeleteAccount />;
      default:
        return <EditProfile />;
    }
  };
  return (
    <div>
      {getComponent()}
    </div>
  );
};

export default Profile;
