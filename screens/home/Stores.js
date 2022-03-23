import React from "react";
import { ScrollView, View, StyleSheet, Dimensions } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { Ionicons } from "@expo/vector-icons";

import HeaderButton from "../../components/UI/HeaderButton";

import CarouselHorizontal from "../../components/home/stores/CarouselHorizontal";
import FlatListHorizontal from "../../components/home/stores/FlatListHorizontal";

const { width, height } = Dimensions.get("screen");

const Stores = (props) => {
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <FlatListHorizontal
        headerComponent={<CarouselHorizontal {...props} />}
        {...props}
      />
    </View>
  );
};

export const screenOptions = (navData) => {
  // console.log(navData.navigation.getState().index)
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "Tiendas",
    title: "Tiendas",
    headerTitleAlign: "center",

    tabBarIcon: () => {
      let index = navData.navigation.getState().index;
      var actual = navData.navigation.getState().routes[index].name;

      actual = actual == "StoresOverview" ? true : false;

      return (
        <Ionicons
          name={actual ? "business" : "business-outline"}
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

const styles = StyleSheet.create({
  viewFlatList: {
    flex: 1,
    marginTop: height * 0.05,
  },
});

export default Stores;
