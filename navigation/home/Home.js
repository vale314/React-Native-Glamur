import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home, {
  screenOptions as screenOptionsHome,
} from "../../screens/bottomTab/Home";

import Inbox, {
  screenOptions as screenOptionsInbox,
} from "../../screens/bottomTab/Inbox";
import ShoppingCart, {
  screenOptions as screenOptionsShoppingCart,
} from "../../screens/bottomTab/ShoppingCart";
import Stores, {
  screenOptions as screenOptionsStores,
} from "../../screens/bottomTab/Stores";
import Favorites, {
  screenOptions as screenOptionsFavorites,
} from "../../screens/bottomTab/Favorites";

const HomeStackNavigator = createBottomTabNavigator();

export const HomeNavigator = () => {
  return (
    <HomeStackNavigator.Navigator initialRouteName={"HomeOverview"}>
      <HomeStackNavigator.Screen
        name="StoresOverview"
        component={Stores}
        options={screenOptionsStores}
      />
      <HomeStackNavigator.Screen
        name="FavoritesOverview"
        component={Favorites}
        options={screenOptionsFavorites}
      />

      <HomeStackNavigator.Screen
        name="HomeOverview"
        component={Home}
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
