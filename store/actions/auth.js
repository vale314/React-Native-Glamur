import { AsyncStorage } from "react-native";
import { USERS } from "../../data/dummy-data";
import * as add from "./ad";

export const AUTHENTICATE = "AUTHENTICATE";
export const LOGOUT = "LOGOUT";
export const SET_DID_TRY_AL = "SET_DID_TRY_AL";

let timer;

const path = "http://localhost:3000";

export const setDidTryAL = () => {
  return { type: SET_DID_TRY_AL };
};

export const authenticate = (userId, token, expiryTime) => {
  return (dispatch) => {
    dispatch(setLogoutTimer(expiryTime));
    dispatch({ type: AUTHENTICATE, userId: userId, token: token });
  };
};

export const signup = (email, password, firstname, lastname) => {
  return async (dispatch) => {
    const response = await fetch(`${path}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        pass: password,
        firstName: firstname,
        lastName: lastname,
      }),
    });

    const resData = await response.json();

    if (resData.error) {
      const error = resData.msg;
      // Dispatch error

      alert(error, [{ text: "Okay" }]);
      throw error(error);
    }

    dispatch(
      authenticate(resData.localId, resData.token, parseInt(resData.expires))
    );
    const expirationDate = new Date(
      new Date().getTime() + parseInt(resData.expires)
    );
    saveDataToStorage(resData.token, resData.localId, expirationDate);
  };
};

export const login = (email, password) => {
  return async (dispatch) => {
    const response = await fetch(`${path}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        pass: password,
      }),
    });

    const resData = await response.json();

    if (resData.error) {
      const error = resData.msg;
      // Dispatch error

      alert(error, [{ text: "Okay" }]);
      throw error(error);
    }

    dispatch(
      authenticate(resData.localId, resData.token, parseInt(resData.expires))
    );
    const expirationDate = new Date(
      new Date().getTime() + parseInt(resData.expires)
    );
    saveDataToStorage(resData.token, resData.localId, expirationDate);
  };
};

export const logout = () => {
  clearLogoutTimer();
  AsyncStorage.removeItem("userData");
  return { type: LOGOUT };
};

const clearLogoutTimer = () => {
  if (timer) {
    clearTimeout(timer);
  }
};

const setLogoutTimer = (expirationTime) => {
  return (dispatch) => {
    timer = setTimeout(() => {
      dispatch(logout());
    }, expirationTime);
  };
};

const saveDataToStorage = (token, userId, expirationDate) => {
  AsyncStorage.setItem(
    "userData",
    JSON.stringify({
      token: token,
      userId: userId,
      expiryDate: expirationDate.toISOString(),
    })
  );
};
