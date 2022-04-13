import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import RecommendProductsProduct from "../../components/products/RecommendProductsProduct";
import HeaderButton from "../../components/UI/HeaderButton";

const { height } = Dimensions.get("screen");

const Recommend = (props) => {
  const { params } = props.route;

  useEffect(() => {
    //if params doest exist return 404
    if (params == undefined || !params.hasOwnProperty("productId")) {
      props.navigation.navigate("Product404Navigator");
      return null;
    }
  }, []);

  return (
    <View style={styles.viewTitle}>
      <RecommendProductsProduct {...props} />
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    title: "Recommend",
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

const styles = StyleSheet.create({
  viewTitle: {
    flex: 1,
    marginHorizontal: 12,
  },

  subDividers1: {
    height: height * 0.003,
  },
});

export default Recommend;
