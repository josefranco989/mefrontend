import {
  clearLocalStorage,
  getLocalStorageItem,
  removeLocalStorageItem,
  setLocalStorageItem,
} from "../../utilities/helpers";

export const TokenService = {
  getLocalAccessToken() {
    return getLocalStorageItem<string>("accessToken");
  },
  getLocalRefreshToken() {
    return getLocalStorageItem<string>("refreshToken");
  },
  setLocalAccessToken(token: string) {
    setLocalStorageItem<string>("accessToken", token);
  },
  setLocalRefreshToken(token: string) {
    setLocalStorageItem<string>("refreshToken", token);
  },
  resetTokens() {
    removeLocalStorageItem("accessToken");
    removeLocalStorageItem("refreshToken");
    clearLocalStorage();
  },
};
