import axios, { AxiosInstance } from "axios";
import { router } from "expo-router";
import Toast from "react-native-toast-message";
import store, { RootState } from "../redux/store";
import { ENV_VARIABLES } from "../services/config";
// import { getTokenFromLocalStorage } from "../utils/common-utils";

const AxiosClient: AxiosInstance = axios.create({
  baseURL: ENV_VARIABLES.API_BASE,
  timeout: 30000, // Optional timeout for all requests
});
// Add request interceptor
AxiosClient.interceptors.request.use(
  (config: any) => {
    // console.log(
    //   `📡 API Call: ${config.method?.toUp } frperCase()} ${ENV_VARIABLES.API_BASE}${
    //     config.url
    //   }`,
    //   "\nRequest Config:",
    //   {
    //     method: config.method,
    //     url: config.url,
    //     data: config.data,
    //     params: config.params,
    //     headers: config.headers,
    //   }
    // );
    const state: RootState = store.getState();
    const token = state.userData.authToken;
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }
    // console.log("🚀 ~ config:", config);
    return config;
  },
  (error: any) => Promise.reject(error)
);

// Add response interceptor
AxiosClient.interceptors.response.use(
  (response: any) => {
    console.log(
      `✅ Success: ${response.config.method?.toUpperCase()} ${
        response.config.url
      } - ${response.status}`
    );
    // console.log(response.data);
    return response;
  },
  (error: any) => {
    console.error("🚨 Request Error:", error.response.data);
    console.log("🚀 ~ error.response:", error.response.status);
    if (error.response.status === 401) {
      router.replace("/");
    }
    Toast.show({
      type: "error",
      text1: error.response.data.message,
    });
    // Pass the error down without handling it here
    return Promise.reject(error);
  }
);
export const uploadFile = async (url: string, fileData: FormData) => {
  try {
    const response = await AxiosClient.post(url, fileData, {
      headers: {
        "Content-Type": "multipart/form-data", // Required for file uploads
      },
    });
    // toast.success("File uploaded successfully!", TOASTER_CONFIG);
    return response.data;
  } catch (error: any) {
    // toast.error(
    //   error.response?.data?.message || "File upload failed",
    //   TOASTER_CONFIG
    // );
    throw error;
  }
};

export default AxiosClient;
