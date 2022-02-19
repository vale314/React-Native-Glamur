import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { IndexNavigator } from "./ShopNavigator";

import Product, {
  screenOptions as screenOptionsLogin,
} from "../screens/products/Product";
import Product404 from "../screens/products/Product404";

const MainStackNavigator = createNativeStackNavigator();

export const MainNavigator = () => {
  return (
    <MainStackNavigator.Navigator defaultScreenOptions={"IndexNavigator"}>
      <MainStackNavigator.Screen
        name="IndexNavigator"
        component={IndexNavigator}
        options={{ headerShown: false }}
      />
      <MainStackNavigator.Screen
        name="ProductNavigator"
        component={Product}
        options={screenOptionsLogin}
      />
      <MainStackNavigator.Screen
        name="Product404Navigator"
        component={Product404}
        options={screenOptionsLogin}
      />
    </MainStackNavigator.Navigator>
  );
};
