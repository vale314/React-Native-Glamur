import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Add, {
  screenOptions as screenOptionsAdd,
} from "../../screens/ad/Ad";

const AddScreenNavigator = createNativeStackNavigator();

export const AddNavigator = () => {
  return (
    <AddScreenNavigator.Navigator>
      <AddScreenNavigator.Screen
        name="Addscreen"
        component={Add}
        options={screenOptionsAdd}
      />
    </AddScreenNavigator.Navigator>
  );
};
