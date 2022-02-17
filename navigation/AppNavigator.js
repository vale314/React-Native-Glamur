import * as React from "react";
import { useSelector } from "react-redux";
import { NavigationContainer } from "@react-navigation/native";
import { IndexNavigator } from "./ShopNavigator";
import { AuthNavigator } from "./auth/Auth";
import StartupScreen from "../screens/StartupScreen";
import { AddNavigator } from "./addScreen/AddScreen";

const AppNavigator = () => {
  const isAuth = useSelector((state) => !!state.auth.token);
  const didTryAutoLogin = useSelector((state) => state.auth.didTryAutoLogin);
  const isViewAd = useSelector((state) => state.ad.ad_view);
  
  console.log("isAuth" + isAuth);
  console.log("isViewAd" + isViewAd);

  return (
    <NavigationContainer>
      {isAuth && !isViewAd && <AddNavigator />}
      {isAuth && isViewAd && <IndexNavigator />}
      {!isAuth && didTryAutoLogin && <AuthNavigator />}
      {!isAuth && !didTryAutoLogin && <StartupScreen />}
    </NavigationContainer>
  );
};

export default AppNavigator;
