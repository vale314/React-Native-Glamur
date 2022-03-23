import React from "react";
import {
  View,
  Text,
  Button,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { Ionicons } from "@expo/vector-icons";

import Colors from "../../constants/Colors";

import HeaderButton from "../../components/UI/HeaderButton";
import Dividers from "../../components/UI/Dividers";

import Women from "../../components/home/categories/Women";
import Cury from "../../components/home/categories/Curvy";
import Men from "../../components/home/categories/Men";
import Makeup from "../../components/home/categories/Makeup";
import HomeAndPets from "../../components/home/categories/HomeAndPets";

const { width, height } = Dimensions.get("screen");

const Categories = (props) => {
  return (
    <View style={styles.view}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        <View style={styles.viewTitle}>
          <Text style={styles.titleSubCategoria}> Mujer </Text>
          <Women {...props} />
          <Dividers style={styles.subDividers1} />
        </View>

        <View style={styles.viewTitle}>
          <Text style={styles.titleSubCategoria}> Curvy </Text>
          <Cury {...props} />
          <Dividers style={styles.subDividers1} />
        </View>

        <View style={styles.viewTitle}>
          <Text style={styles.titleSubCategoria}> Hombre </Text>
          <Men {...props} />
          <Dividers style={styles.subDividers1} />
        </View>

        <View style={styles.viewTitle}>
          <Text style={styles.titleSubCategoria}> Bellaza </Text>
          <Makeup {...props} />
          <Dividers style={styles.subDividers1} />
        </View>

        <View style={styles.viewTitle}>
          <Text style={styles.titleSubCategoria}> Casa y Mascotas </Text>
          <HomeAndPets {...props} />
          <Dividers style={styles.subDividers1} />
        </View>
      </ScrollView>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "Categorias",
    title: "Categorias",
    headerTitleAlign: "center",

    tabBarIcon: () => {
      let index = navData.navigation.getState().index;
      var actual = navData.navigation.getState().routes[index].name;

      actual = actual == "CategoriesOverview" ? true : false;

      return (
        <Ionicons
          name={actual ? "shirt" : "shirt-outline"}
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
  container: {
    flex: 1,
  },

  view: {
    flex: 1,
    backgroundColor: "white",
  },

  viewTitle: {
    marginLeft: 5,
    paddingBottom: height * 0.011,
    paddingTop: height * 0.01,
  },

  subDividers1: {
    height: height * 0.003,
  },

  subDividers2: {
    height: height * 0.021,
  },

  titleSubCategoria: {
    textAlign: "left",
    fontSize: width * 0.038,
    fontWeight: "bold",
    marginBottom: 5,
    textTransform: "capitalize",
  },
});

export default Categories;
