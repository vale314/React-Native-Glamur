import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";
import Colors from "../../constants/Colors";

const Inbox = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Inbox Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "InboxOverview",
    title: "Inbox",
    headerTitleAlign: 'center',

    tabBarIcon: () =>
    {
      let index = navData.navigation.getState().index
      var actual = navData.navigation.getState().routes[index].name;

      actual = actual == "InboxOverview" ? true : false;
      
      return(
        <Ionicons 
          name={actual ? "file-tray" : "file-tray-outline"} 
          size={23} 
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

export default Inbox;
