import React, { useState, useEffect } from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import { Dimensions } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { useDispatch, useSelector } from "react-redux";

import HeaderButton from "../../components/UI/HeaderButton";

import Product, { screenOptions as screenOptionsProduct } from "../../screens/products/Product";
import Reviews, { screenOptions as screenOptionsReviews } from "../../screens/products/Reviews";
import Recommend, { screenOptions as screenOptionsRecommend } from "../../screens/products/Recomend";

import * as productActions from "../../store/actions/product";

const CategoriesStackNavigator = createMaterialTopTabNavigator();

const { width, height } = Dimensions.get("screen");

export const ProductHeaderNavigator = (props) => {
  const show_header_product = useSelector((state) => state.navigation.show_header_product);

  return (
    <CategoriesStackNavigator.Navigator
      initialRouteName={"ProductOverview"}
      screenOptions={{
        tabBarActiveTintColor: "black",
        tabBarScrollEnabled: false,
        swipeEnabled: false,
        tabBarStyle: {
          display: show_header_product ? "flex" : "none",
        },

        tabBarIndicatorStyle: {
          backgroundColor: "black",
          width: width * 0.15,
          left: width * 0.09,
        },

        tabBarLabelStyle: {
          fontWeight: "400",
        },

        tabBarItemStyle: { width: width * 0.33, height: 38 },

        tabBarContentContainerStyle: {
          backgroundColor: "transparent",
        },
      }}
    >
      <CategoriesStackNavigator.Screen
        name="ProductOverview"
        component={Product}
        options={screenOptionsProduct}
        initialParams={{
          productId: props.route.params ? props.route.params.productId : 0,
        }}
      />

      <CategoriesStackNavigator.Screen
        name="ReviewsOverview"
        component={Reviews}
        options={screenOptionsReviews}
        initialParams={{
          productId: props.route.params ? props.route.params.productId : 0,
        }}
      />

      <CategoriesStackNavigator.Screen
        name="RecommendOverview"
        component={Recommend}
        options={screenOptionsRecommend}
        initialParams={{
          productId: props.route.params ? props.route.params.productId : 0,
        }}
      />
    </CategoriesStackNavigator.Navigator>
  );
};

export const screenOptions = (navData) => {
  const dispatch = useDispatch();
  return {
    title: "",
    headerShown: true,
    headerTitleAlign: "center",

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Back"
          iconName={"chevron-back-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            let action = productActions.categorie_add(undefined);
            dispatch(action);
            if (navData.navigation.canGoBack()) {
              navData.navigation.goBack();
            } else {
              navData.navigation.reset({
                index: 0,
                routes: [
                  {
                    name: "IndexNavigator",
                    params: {},
                  },
                ],
              });
            }
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton} left={true}>
        <Item
          title="Search"
          iconName={"cart-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            // navData.navigation.navigate("Search");
          }}
        />
        <Item
          title="Search"
          iconName={"ellipsis-horizontal-sharp"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            // navData.navigation.navigate("Search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default ProductHeaderNavigator;
