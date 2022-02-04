import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Orders, {
  screenOptions as screenOptionsOrders,
} from "../../screens/settings/Orders";

const OrdersStackNavigator = createNativeStackNavigator();

export const OrdersNavigator = () => {
  return (
    <OrdersStackNavigator.Navigator initialRouteName={"OrdersOverview"}>
      <OrdersStackNavigator.Screen
        name="OrdersOverview"
        component={Orders}
        options={screenOptionsOrders}
      />
    </OrdersStackNavigator.Navigator>
  );
};
