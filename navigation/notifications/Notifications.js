import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Notifications, {
  screenOptions as screenOptionsNotifications,
} from "../../screens/users/Notifications";

const NotificationsStackNavigator = createNativeStackNavigator();

export const NotificationsNavigator = () => {
  return (
    <NotificationsStackNavigator.Navigator
      initialRouteName={"NotificationsOverview"}
    >
      <NotificationsStackNavigator.Screen
        name="NotificationsOverview"
        component={Notifications}
        options={screenOptionsNotifications}
      />
    </NotificationsStackNavigator.Navigator>
  );
};
