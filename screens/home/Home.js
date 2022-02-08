import React from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  Dimensions,
  FlatList,
  Image,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

import Colors from "../../constants/Colors";

import ButtonCategories from "../../components/shop/ButtonCategories";

const data = [
  "https://i.imgur.com/Quzh9te.png",
  "https://cdn.dribbble.com/users/3281732/screenshots/11192830/media/7690704fa8f0566d572a085637dd1eee.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/13130602/media/592ccac0a949b39f058a297fd1faa38e.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/9165292/media/ccbfbce040e1941972dbc6a378c35e98.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/11205211/media/44c854b0a6e381340fbefe276e03e8e4.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/7003560/media/48d5ac3503d204751a2890ba82cc42ad.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/6727912/samji_illustrator.jpeg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/13661330/media/1d9d3cd01504fa3f5ae5016e5ec3a313.jpg?compress=1&resize=1200x1200",
];

// const dataCategories = [
//   "MUJER",
//   "CURVY",
//   "NIÑOS",
//   "HOMBRE",
//   "BELLEZA",
//   "HOGAR + MASCOTAS",
// ];

const Home = () => {
  const { width, height } = Dimensions.get("screen");

  const imageW = width * 1;
  const imageH = imageW * 0.9;

  return (
    <View style={styles.view}>
      <SafeAreaView contentContainerStyle={styles.container}>
        {/* <FlatList
          data={dataCategories}
          keyExtractor={(_, i) => {
            i.toString();
          }}
          horizontal
          pagingEnabled
          renderItem={({ item }) => (
            <View key="{item}">
              <ButtonCategories title={item} active={true} />
            </View>
          )}
        /> */}

        <FlatList
          data={data}
          keyExtractor={(_, i) => {
            i.toString();
          }}
          horizontal
          pagingEnabled
          renderItem={({ item }) => (
            <View key="{item}">
              <Image
                source={{ uri: item }}
                style={{
                  width: imageW,
                  height: imageH,
                  resizeMode: "cover",
                }}
              />
            </View>
          )}
        />

        <Image
          source={{ uri: "https://i.imgur.com/KRGGpyK.png" }}
          style={{
            width: width * 1,
            height: imageW * 0.2,
            resizeMode: "cover",
          }}
        />

        <Text>
          Home Screen Home Screen Home Screen Home Screen Home Screen Home
          Screen Home Screen Home Screen Home Screen Home Screen Home Screen
          Home Screen Home Screen Home Screen Home Screen Home Screen Home
          Screen Home Screen Home Screen{" "}
        </Text>
      </SafeAreaView>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

    title: "Overview",
  };
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollView: {
    justifyContent: "center",
  },

  view: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default Home;
