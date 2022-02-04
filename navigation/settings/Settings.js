import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Settings, {
  screenOptions as screenOptionsSettings,
} from "../../screens/users/SettingsHome";
import Profile, {
  screenOptions as screenOptionsProfile,
} from "../../screens/settings/Profile";

const SettingsStackNavigator = createNativeStackNavigator();

export const SettingsNavigator = () => {
  return (
    <SettingsStackNavigator.Navigator>
      <SettingsStackNavigator.Screen
        name="SettingsOverview"
        component={Settings}
        options={screenOptionsSettings}
      />
      <SettingsStackNavigator.Screen
        name="ProfileOverview"
        component={Profile}
        options={screenOptionsProfile}
      />
    </SettingsStackNavigator.Navigator>
  );
};
