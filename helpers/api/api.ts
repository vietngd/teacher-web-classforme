import axios from "axios";
import { getCookie, setCookie } from "cookies-next";
import { parse } from "json-bigint";
import { v4 as uuidv4 } from "uuid";
import {
  API_URL,
  DOMAIN_URL,
  TEACHER_REFRESH_TOKEN,
  TEACHER_TOKEN,
} from "../constants/constants";
import { oauth2Logout, refreshOAuth2Tokens } from "../utils/oauth2";
import { resetSocket } from "../utils/socket";

interface RequestProps {
  method: "get" | "post" | "put" | "delete" | "PATCH";
  url?: string;
  data?: any;
  headers?: any;
  [propsName: string]: any;
  baseURL?: string;
}
let isRefreshing = false;
let subscribers: Array<any> = [];

function addSubscriber(callback: any) {
  subscribers.push(callback);
}

function onRefreshed(new_token: any) {
  subscribers = subscribers.map((callback) => callback(new_token));
  subscribers = [];
}
const request = axios.create({
  baseURL: API_URL,
  timeout: 40000,
});
const logout = () => {
  subscribers = [];
  resetSocket();
  oauth2Logout();
  if (typeof window !== "undefined") window.location.href = "/";
};

request.interceptors.request.use(
  (config: any) => {
    if (
      config.url.indexOf("/login") !== -1 ||
      config.url.indexOf("/refresh-token") !== -1 ||
      config.url.indexOf("/oauth2/token") !== -1 ||
      config.url.indexOf("/mid/v1/users/sso/user-info") !== -1
    ) {
      delete config.headers.Authorization;
    }
    return { ...config, headers: { ...config?.headers } };
  },
  (error) => Promise.reject(error)
);

request.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error?.response && error?.response?.status === 401) {
      const refreshToken = getCookie(TEACHER_REFRESH_TOKEN, {
        domain: DOMAIN_URL,
      });
      if (error.config.url.indexOf("refresh-token") !== -1) {
        logout();
      }
      if (refreshToken && !originalRequest._retry) {
        originalRequest._retry = true;
        if (!isRefreshing) {
          isRefreshing = true;
          try {
            const data = await refreshOAuth2Tokens();
            isRefreshing = false;
            onRefreshed(data.access_token);
            // return new Promise((resolve) => {
            //   axios.defaults.headers.common["Authorization"] =
            //     "Bearer " + data.access_token;
            //   originalRequest.headers["Authorization"] =
            //     "Bearer " + data.access_token;
            //   resolve(axios(originalRequest));
            // });
          } catch (error) {
            logout();
          }
        }
        const retryOriginalRequest = new Promise((resolve) => {
          addSubscriber((new_token: any) => {
            originalRequest.headers.Authorization = `Bearer ${new_token}`;
            resolve(axios(originalRequest));
          });
        });
        return retryOriginalRequest;
      } else {
        logout();
      }
    }
    return Promise.reject(error.response);
  }
);

const api = (options: RequestProps, isServer?: boolean) => {
  const token = getCookie(TEACHER_TOKEN, { domain: DOMAIN_URL });
  const uuid = getCookie("uuid");
  let headers = {
    "Accept-Language": "vi",
    "m-platform": "WEB",
    tcode: "cfm",
    ...options.headers,
  };
  if (token) headers = { Authorization: `Bearer ${token}`, ...headers };
  if (uuid) {
    headers = { ...headers, "m-device-id": uuid };
  } else {
    const newUuid = uuidv4();
    setCookie("uuid", newUuid);
    headers = { ...headers, "m-device-id": newUuid };
  }

  return request({
    baseURL: options.baseURL || API_URL,
    responseType: "json",
    ...options,
    headers,
    transformResponse: function (response) {
      return isServer ? JSON.parse(response) : parse(response);
    },
  });
};

export default api;
