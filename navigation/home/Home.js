import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Inbox, {
  screenOptions as screenOptionsInbox,
} from "../../screens/home/Inbox";
import ShoppingCart, {
  screenOptions as screenOptionsShoppingCart,
} from "../../screens/home/ShoppingCart";
import Stores, {
  screenOptions as screenOptionsStores,
} from "../../screens/home/Stores";
import Categories, {
  screenOptions as screenOptionsCategories,
} from "../../screens/home/Categories";

import HomeCategories, {
  screenOptions as screenOptionsHome,
} from "./HomeCategories";

const HomeStackNavigator = createBottomTabNavigator();

export const HomeNavigator = () => {
  
  return (
    <HomeStackNavigator.Navigator 
        initialRouteName={"HomeOverview"} 

        screenOptions={{
          tabBarActiveTintColor: 'black',
          tabBarInactiveTintColor: 'black',
        }}

      >
      <HomeStackNavigator.Screen
        name="StoresOverview"
        component={Stores}
        options={screenOptionsStores}
      />

      <HomeStackNavigator.Screen
        name="CategoriesOverview"
        component={Categories}
        options={screenOptionsCategories}
      />

      <HomeStackNavigator.Screen
        name="HomeOverview"
        component={HomeCategories}
        options={screenOptionsHome}
      />

      <HomeStackNavigator.Screen
        name="InboxOverview"
        component={Inbox}
        options={screenOptionsInbox}
      />

      <HomeStackNavigator.Screen
        name="ShoppingCartOverview"
        component={ShoppingCart}
        options={screenOptionsShoppingCart}
      />
    </HomeStackNavigator.Navigator>
  );
};
