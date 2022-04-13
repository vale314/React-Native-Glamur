import React, { useState } from "react";
import "react-native-gesture-handler";
import AppNavigator from "./navigation/AppNavigator";
import ReduxThunk from "redux-thunk";
import { Provider } from "react-redux";
import { createStore, combineReducers, applyMiddleware } from "redux";
import AppLoading from "expo-app-loading";
import { composeWithDevTools } from "redux-devtools-extension";
import * as Font from "expo-font";
import { LogBox } from "react-native";

import authReducer from "./store/reducers/auth";
import ad from "./store/reducers/ad";
import navigation from "./store/reducers/navigation";
import product from "./store/reducers/product";

const rootReducer = combineReducers({
  ad: ad,
  auth: authReducer,
  navigation: navigation,
  product: product,
});

// console.log(window);

const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__;

// const composeEnhancer = (window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ != null) || compose;

const store = createStore(rootReducer, applyMiddleware(ReduxThunk));
// const store = createStore(
//   rootReducer,
//   composeEnhancer(applyMiddleware(ReduxThunk))
// );

const fetchFonts = () => {
  try {
    return Font.loadAsync({
      "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
      "open-sans-bold": require("./assets/fonts/OpenSans-Bold.ttf"),
      "BebasNeue-Regular": require("./assets/fonts/BebasNeue-Regular.ttf"),
    });
  } catch (e) {
    // Safari FontObserver timeout after 3000ms, this will fail silently
    console.log(e);
  }
};

export default function App() {
  const [fontLoaded, setFontLoaded] = useState(false);

  LogBox.ignoreLogs([
    "[react-native-gesture-handler] Seems like you're using an old API with gesture components, check out new Gestures system!",
  ]);

  if (!fontLoaded) {
    return (
      <AppLoading
        startAsync={fetchFonts}
        onFinish={() => {
          setFontLoaded(true);
        }}
        onError={console.warn}
      />
    );
  }

  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}
