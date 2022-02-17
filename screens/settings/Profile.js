import React from "react";
import { View, Text } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

const Profile = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Profile Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "ProfileOverview",
    headerTitleAlign: 'center',
    // headerLeft: () => (
    //   <HeaderButtons HeaderButtonComponent={HeaderButton}>
    //     <Item
    //       title="Menu"
    //       iconName={"ios-menu"}
    //       onPress={() => {
    //         navData.navigation.toggleDrawer();
    //       }}
    //     />
    //   </HeaderButtons>
    // ),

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

export default Profile;
