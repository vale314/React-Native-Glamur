import React from "react";
import { View, Text } from "react-native";

const Busqueda = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Busqueda Screen</Text>
    </View>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "HomeOverview",
};

export default Busqueda;
