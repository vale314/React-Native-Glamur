import React from "react";
import { View, Text } from "react-native";

const SignUp = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>SignUp Screen</Text>
    </View>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "SignUp",
  headerTitleAlign: 'center',
};

export default SignUp;
