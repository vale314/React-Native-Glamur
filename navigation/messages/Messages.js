import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Messages, {
  screenOptions as screenOptionsMessages,
} from "../../screens/users/Messages";

const MessagesStackNavigator = createNativeStackNavigator();

export const MessagesNavigator = () => {
  return (
    <MessagesStackNavigator.Navigator initialRouteName={"MessagesOverview"}>
      <MessagesStackNavigator.Screen
        name="MessagesOverview"
        component={Messages}
        options={screenOptionsMessages}
      />
    </MessagesStackNavigator.Navigator>
  );
};
