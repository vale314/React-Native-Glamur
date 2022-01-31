import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createDrawerNavigator,
  DrawerItemList,
} from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";

import { useDispatch } from "react-redux";
import { View, SafeAreaView, Button, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Home from "../screens/Users/Home";
import Login, {
  screenOptions as screenOptionsLogin,
} from "../screens/Users/Login";
import SignUp, {
  screenOptions as screenOptionsSignUp,
} from "../screens/Users/SignUp";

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

const HomeStackNavigator = createNativeStackNavigator();

export const HomeNavigator = () => {
  return (
    <HomeStackNavigator.Navigator>
      <HomeStackNavigator.Screen name="HomeOverview" component={Home} />
    </HomeStackNavigator.Navigator>
  );
};

const ShopDrawerNavigator = createDrawerNavigator();

export const IndexNavigator = () => {
  const dispatch = useDispatch();

  return (
    <ShopDrawerNavigator.Navigator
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
                  // props.navigation.navigate('Auth');
                }}
              />
            </SafeAreaView>
          </View>
        );
      }}
      screenOptions={{
        drawerActiveTintColor: Colors.primary,
      }}
    >
      <ShopDrawerNavigator.Screen
        name="Home"
        component={HomeNavigator}
        options={{
          drawerIcon: (props) => (
            <Ionicons
              name={Platform.OS === "android" ? "md-cart" : "ios-cart"}
              size={23}
              color={props.color}
            />
          ),
        }}
      />
    </ShopDrawerNavigator.Navigator>
  );
};
