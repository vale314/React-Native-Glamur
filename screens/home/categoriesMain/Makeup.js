import React from "react";
import { View, Text } from "react-native";

const Makeup = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Makeup Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

    title: "Makeup",
  };
};

export default Makeup;
