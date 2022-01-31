import React from "react";
import { View, Text } from "react-native";

const Stores = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Stores Screen</Text>
    </View>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "StoresOverview",
};

export default Stores;
