import React, { useEffect } from "react";
import LoginPage from "@mfc/components/login/LoginPage";
import { useRouter } from "next/router";
import Loading from "../common/Loading";

const LoginZalo = () => {
  const router = useRouter();
  const { code, state } = router.query;

  useEffect(() => {
    if (code && state) {
      // Gọi hàm handleLogin với code và state
      handleLogin(code, state);
    }
  }, [code, state]);

  const handleLogin = (code: any, state: any) => {
    // Thực hiện các thao tác liên quan đến đăng nhập bằng code và state
  };

  return code ? <Loading /> : <LoginPage />;
};

export default LoginZalo;
