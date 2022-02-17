import React from "react";
import { View, Text, Button, StyleSheet, ImageBackground, TouchableHighlight } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { useDispatch } from "react-redux";

import * as adActions from "../../store/actions/ad";

import HeaderButton from "../../components/UI/HeaderButton";
import Colors from "../../constants/Colors";

const Add = () => {
  const dispatch = useDispatch();

  const onPress = (e) => {
    console.log("add");
  }

  return (
    <TouchableHighlight onPress={onPress} underlayColor="#fff" style={styles.touchableHighlight}>
      <View style={styles.view}>
          <ImageBackground source={{uri: "https://i.imgur.com/f6OJd7J.png"}} resizeMode="cover" style={styles.image}>

          </ImageBackground>
        </View>
      </TouchableHighlight>
  );
};

export const screenOptions = (navData) => {
  const dispatch = useDispatch();

  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "",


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
    headerTransparent: true,
    headerStyle:{
      backgroundColor:"transparent"
    },
    headerShadowVisible:false,

    headerRight: () => (

      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item 
          title="Skip" 
          buttonStyle={{color:"black"}}
          onPress={() => {
              dispatch(adActions.check_add());
            }} 
        />
      </HeaderButtons>
      
    ),
  };
};

const styles = StyleSheet.create({

  view:{
    flex: 1
  },
  
  touchableHighlight: {
    flex: 1
  },

  container: {
    flex: 1, 
    alignItems: "center", 
    justifyContent: "center"
  },
  image: {
    flex: 1,
    justifyContent: "center"
  },
  text: {
    color: "white",
    fontSize: 42,
    lineHeight: 84,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000c0"
  }
});

export default Add;
