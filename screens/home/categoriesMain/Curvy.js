import React from "react";
import { View, Text } from "react-native";

const Curvy = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Curvy Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

    title: "Curvy",
  };
};

export default Curvy;
