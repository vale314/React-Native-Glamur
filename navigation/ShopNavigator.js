import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createDrawerNavigator,
  DrawerItemList,
} from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";

import { useDispatch } from "react-redux";
import { View, SafeAreaView, Button, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Home, {
  screenOptions as screenOptionsHome,
} from "../screens/Users/Home";
import Login, {
  screenOptions as screenOptionsLogin,
} from "../screens/auth/Login";
import SignUp, {
  screenOptions as screenOptionsSignUp,
} from "../screens/auth/SignUp";
import Busqueda, {
  screenOptions as screenOptionsBusqueda,
} from "../screens/Users/Busqueda";
import Inbox, {
  screenOptions as screenOptionsInbox,
} from "../screens/Users/Inbox";
import ShoppingCart, {
  screenOptions as screenOptionsShoppingCart,
} from "../screens/Users/ShoppingCart";
import Stores, {
  screenOptions as screenOptionsStores,
} from "../screens/Users/Stores";
import Settings, {
  screenOptions as screenOptionsSettings,
} from "../screens/Settings/SettingsHome";
import Pedidos, {
  screenOptions as screenOptionsPedidos,
} from "../screens/Settings/Pedidos";
import * as authActions from "../store/actions/auth";

import { Dimensions } from "react-native";

import Colors from "../constants/Colors";

const AuthStackNavigator = createNativeStackNavigator();

export const AuthNavigator = () => {
  return (
    <AuthStackNavigator.Navigator>
      <AuthStackNavigator.Screen
        name="Login"
        component={Login}
        options={screenOptionsLogin}
      />
      <AuthStackNavigator.Screen
        name="SignUp"
        component={SignUp}
        options={screenOptionsSignUp}
      />
    </AuthStackNavigator.Navigator>
  );
};

const HomeStackNavigator = createBottomTabNavigator();

export const HomeNavigator = () => {
  return (
    <HomeStackNavigator.Navigator initialRouteName={"HomeOverview"}>
      <HomeStackNavigator.Screen
        name="StoresOverview"
        component={Stores}
        options={screenOptionsStores}
      />
      <HomeStackNavigator.Screen
        name="BusquedaOverview"
        component={Busqueda}
        options={screenOptionsBusqueda}
      />

      <HomeStackNavigator.Screen
        name="HomeOverview"
        component={Home}
        options={screenOptionsHome}
      />

      <HomeStackNavigator.Screen
        name="InboxOverview"
        component={Inbox}
        options={screenOptionsInbox}
      />

      <HomeStackNavigator.Screen
        name="ShoppingCartOverview"
        component={ShoppingCart}
        options={screenOptionsShoppingCart}
      />
    </HomeStackNavigator.Navigator>
  );
};

const SettingsStackNavigator = createNativeStackNavigator();

export const SettingsNavigator = () => {
  return (
    <SettingsStackNavigator.Navigator>
      <SettingsStackNavigator.Screen
        name="SettingsOverview"
        component={Settings}
        options={screenOptionsSettings}
      />
      <SettingsStackNavigator.Screen
        name="PedidosOverview"
        component={Pedidos}
        options={screenOptionsPedidos}
      />
    </SettingsStackNavigator.Navigator>
  );
};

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

      {/* <IndexDrawerNavigator.Screen
        name="StoresOverview"
        component={Stores}
        options={screenOptionsStores}
      />
      <IndexDrawerNavigator.Screen
        name="BusquedaOverview"
        component={Busqueda}
        options={screenOptionsBusqueda}
      /> */}
    </IndexDrawerNavigator.Navigator>
  );
};
