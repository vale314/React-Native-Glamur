import React from "react";
import { SafeAreaView, StyleSheet, View, ScrollView, Text } from "react-native";

import FifthBanner from "../../../components/home/categoriesMain/homeAndPets/FifthBanner";
import FirstBanner from "../../../components/home/categoriesMain/homeAndPets/FirstBanner";
import FlashListProducts from "../../../components/home/categoriesMain/homeAndPets/FlashListProducts";
import FourthBanner from "../../../components/home/categoriesMain/homeAndPets/FourthBanner";
import NewsProducts from "../../../components/home/categoriesMain/homeAndPets/NewsProducts";
import SecondBanner from "../../../components/home/categoriesMain/homeAndPets/SecondBanner";
import SixthBanner from "../../../components/home/categoriesMain/homeAndPets/SixthBanner";
import SubcategoriesHome from "../../../components/home/categoriesMain/homeAndPets/Subcategories";
import ThirdBanner from "../../../components/home/categoriesMain/homeAndPets/ThirdBanner";
import RecommendProducts from "../../../components/home/categoriesMain/homeAndPets/RecommendProducts";

const HomeAndPets = (props) => {
  return (
    <View style={styles.view}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        <FirstBanner {...props} />

        <SubcategoriesHome {...props} />

        <SecondBanner {...props} />

        <FlashListProducts {...props} />

        <ThirdBanner {...props} />

        <FourthBanner {...props} />

        <FifthBanner {...props} />

        <SixthBanner {...props} />

        <NewsProducts {...props} />

        <RecommendProducts {...props} />
      </ScrollView>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

    title: "Hogas y Mascotas",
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
});

export default HomeAndPets;
