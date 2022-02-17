import React from "react";
import { View, Text } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

const Busqueda = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Busqueda Screen</Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "BusquedaOverview",
    headerTitleAlign: 'center',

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
        <Item title="Limpiar" buttonStyle={{color:"black"}} />
      </HeaderButtons>
    ),
  };
};

export default Busqueda;
