import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthMain, {
  screenOptions as screenOptionsAuthMain,
} from "../../screens/auth/AuthMain";
import Login, {
  screenOptions as screenOptionsLogin,
} from "../../screens/auth/Login";
import SignUp, {
  screenOptions as screenOptionsSignUp,
} from "../../screens/auth/SignUp";

const AuthStackNavigator = createNativeStackNavigator();

export const AuthNavigator = () => {
  return (
    <AuthStackNavigator.Navigator defaultScreenOptions={"AuthMain"}>
      <AuthStackNavigator.Screen
        name="AuthMain"
        component={AuthMain}
        options={screenOptionsAuthMain}
      />
      <AuthStackNavigator.Screen
        name="Login"
        component={Login}
        options={screenOptionsLogin}
      />
      <AuthStackNavigator.Screen
        name="SignUp"
        component={SignUp}
        options={screenOptionsSignUp}
      />
    </AuthStackNavigator.Navigator>
  );
};
