import React from "react";
import { View, Text, Button } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { Ionicons } from "@expo/vector-icons";

import HeaderButton from "../../components/UI/HeaderButton";

import Colors from "../../constants/Colors";

const Stores = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Stores Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  var actual = navData.route.name;
  // console.log(navData.navigation.getState().index)
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "StoresOverview",
    title: "Stores",
    headerTitleAlign: 'center',

    tabBarIcon: () =>  {
      let index = navData.navigation.getState().index
      var actual = navData.navigation.getState().routes[index].name;

      actual = actual == "StoresOverview" ? true : false;
      
      return(
        <Ionicons 
          name={actual ? "business" : "business-outline"} 
          size={23} color={Colors.primary} 
          color={"black"} 
        />
      )},

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Menu"
          iconName={"ios-menu"}
          buttonStyle={{color:"black"}}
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
          buttonStyle={{color:"black"}}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default Stores;
