import React from "react";
import { View, Text } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { Ionicons } from "@expo/vector-icons";

import HeaderButton from "../../components/UI/HeaderButton";

import Colors from "../../constants/Colors";

const ShoppingCart = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>ShoppingCart Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "ShoppingCartOverview",
    title: "Cart",
    headerTitleAlign: "center",

    tabBarIcon: () => {
      let index = navData.navigation.getState().index;
      var actual = navData.navigation.getState().routes[index].name;

      actual = actual == "ShoppingCartOverview" ? true : false;

      return (
        <Ionicons
          name={actual ? "cart" : "cart-outline"}
          size={23}
          color={"black"}
        />
      );
    },

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Menu"
          iconName={"ios-menu"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.toggleDrawer();
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Search"
          iconName={"ios-search"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default ShoppingCart;
