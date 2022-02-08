import React from "react";
import { View, Text } from "react-native";

const HomeAndPets = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>HomeAndPets Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

    title: "HomeAndPets",
  };
};

export default HomeAndPets;
