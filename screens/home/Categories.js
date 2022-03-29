import React, {useState, useEffect} from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  FlatList
} from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { Ionicons } from "@expo/vector-icons";

import HeaderButton from "../../components/UI/HeaderButton";
import Dividers from "../../components/UI/Dividers";

import { fetchJson } from "../../utils/fetchApi";
import Categorie from "../../components/home/categories/Categorie";

const { width, height } = Dimensions.get("screen");

const Categories = (props) => {

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchJson("/api/categorie/categories", "GET")
      .then((res) => {

        setCategories(res.result);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  return (
    <View style={styles.view}>

        <FlatList 
          data={categories}
          keyExtractor={(_, i) => {
            i.toString();
          }}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}

          renderItem={({ item }) => (

            <View style={styles.viewTitle}>
            <Text style={styles.titleSubCategoria}> {item.categorie} </Text>
            <Categorie {...props} categorie={item.categorie}/>
            <Dividers style={styles.subDividers1} />
          </View>
          )}
        />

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
