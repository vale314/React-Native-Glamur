import React from "react";

import {
  createDrawerNavigator,
  DrawerItemList,
} from "@react-navigation/drawer";

import { useDispatch } from "react-redux";
import { View, SafeAreaView, Button, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import * as authActions from "../store/actions/auth";
import * as addActions from "../store/actions/ad";

import { HomeNavigator } from "./home/Home";
import { SearchNavigator } from "./search/Search";
import { SettingsNavigator } from "./settings/Settings";
import { OrdersNavigator } from "./orders/Orders";
import { NotificationsNavigator } from "./notifications/Notifications";
import { MessagesNavigator } from "./messages/Messages";
import { FavoritesNavigator } from "./favorites/Favorites";

import Colors from "../constants/Colors";

const IndexDrawerNavigator = createDrawerNavigator();

export const IndexNavigator = () => {
  const dispatch = useDispatch();

  return (
    <IndexDrawerNavigator.Navigator
      initialRouteName="Home"
      drawerContent={(props) => {
        return (
          <View style={{ flex: 1, paddingTop: 20 }}>
            <SafeAreaView forceInset={{ top: "always", horizontal: "never" }}>
              <DrawerItemList {...props} />
              <Button
                title="Logout"
                color={Colors.primary}
                onPress={() => {
                  dispatch(authActions.logout());
                  dispatch(addActions.uncheck_add());
                }}
              />
            </SafeAreaView>
          </View>
        );
      }}
      screenOptions={{
        drawerActiveTintColor: Colors.primary,
        headerTitle: "GLAMUR",
        inactiveBackgroundColor: true,
        headerShown: false,
        drawerStyle: {
          // width: Dimensions.get("window").width * 0.9,
        },
      }}
    >
      <IndexDrawerNavigator.Screen
        name="Home"
        component={HomeNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons name={"home-outline"} size={23} color={props.color} />
          ),
        }}
      />

      <IndexDrawerNavigator.Screen
        name="Settings"
        component={SettingsNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons name={"settings-outline"} size={23} color={props.color} />
          ),
        }}
      />
      <IndexDrawerNavigator.Screen
        name="Search"
        component={SearchNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons name={"search-outline"} size={23} color={props.color} />
          ),
        }}
      />
      <IndexDrawerNavigator.Screen
        name="Notifications"
        component={NotificationsNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons
              name={"notifications-outline"}
              size={23}
              color={props.color}
            />
          ),
        }}
      />
      <IndexDrawerNavigator.Screen
        name="Messages"
        component={MessagesNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons
              name={"chatbubbles-outline"}
              size={23}
              color={props.color}
            />
          ),
        }}
      />

      <IndexDrawerNavigator.Screen
        name="Orders"
        component={OrdersNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons name={"basket-outline"} size={23} color={props.color} />
          ),
        }}
      />

      <IndexDrawerNavigator.Screen
        name="Favorites"
        component={FavoritesNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons name={"star-outline"} size={23} color={props.color} />
          ),
        }}
      />
    </IndexDrawerNavigator.Navigator>
  );
};
