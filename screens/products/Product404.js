import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

const Product404 = (props) => {
  const seconds = 3000;

  useEffect(() => {
    setTimeout(() => {
      props.navigation.reset({
        index: 0,
        routes: [
          {
            name: "IndexNavigator",
            params: {},
          },
        ],
      });
    }, seconds);
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Product 404 Screen {seconds / 1000}s para regresar</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    headerBackTitleVisible: false,
    headerTitle: "ProductOverview",
    headerTitleAlign: "center",

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Search"
          iconName={"ios-search"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default Product404;
