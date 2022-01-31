import React from "react";
import { View, Text } from "react-native";

const ShoppingCart = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>ShoppingCart Screen</Text>
    </View>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "ShoppingCartOverview",
};

export default ShoppingCart;
