import React from "react";
import { View, Text, Button } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { useDispatch } from "react-redux";

import * as adActions from "../../store/actions/ad";

import HeaderButton from "../../components/UI/HeaderButton";
import Colors from "../../constants/Colors";

const Add = () => {
  const dispatch = useDispatch();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Close Screen</Text>

      <Button
        title={"Profile"}
        color={Colors.accent}
        onPress={() => {
          dispatch(adActions.check_add());
        }}
      />
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "AddOverview",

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
          title="Skip"
          //   iconName={"ios-search"}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default Add;
