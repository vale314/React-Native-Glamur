import React from "react";
import { View, Text } from "react-native";

const Children = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Children Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

    title: "Children",
  };
};

export default Children;
