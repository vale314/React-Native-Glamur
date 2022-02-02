import React from "react";
import { View, Text, Button } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";
import Colors from "../../constants/Colors";

const Settings = (props) => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Settings Screen</Text>
      <Button
        title={"Pedidos"}
        color={Colors.accent}
        onPress={() => {
          props.navigation.navigate("PedidosOverview");
        }}
      />
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    headerBackTitleVisible: true,
    // headerShown: true,
    headerTitle: "SettingsOverview",

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Menu"
          iconName={"ios-menu"}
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
          onPress={() => {
            // navData.navigation.navigate("Cart");
            console.log("search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default Settings;
