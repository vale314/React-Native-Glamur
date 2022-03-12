import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { IndexNavigator } from "./ShopNavigator";

import { screenOptions as screenOptionsProduct404 } from "../screens/products/Product";

import Product404 from "../screens/products/Product404";
import ProductNavigator, {
  screenOptions as screenOptionsProduct,
} from "./product/ProductNavigator";
import Result, {
  screenOptions as screenOptionsResult,
} from "../screens/result/Result";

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
        name="ResultNavigator"
        component={Result}
        options={screenOptionsResult}
      />

      <MainStackNavigator.Screen
        name="ProductNavigator"
        component={ProductNavigator}
        options={{ headerShown: false }}
      />
      <MainStackNavigator.Screen
        name="Product404Navigator"
        component={Product404}
        options={screenOptionsProduct}
      />
    </MainStackNavigator.Navigator>
  );
};
