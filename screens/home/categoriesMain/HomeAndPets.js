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
import HeaderRecommend from "./utils/HeaderRecommend";

const HeaderComponent = (props) => {
  return (
    <View style={styles.view}>
      <FirstBanner {...props} />

      <SubcategoriesHome {...props} />

      <SecondBanner {...props} />

      <FlashListProducts {...props} />

      <ThirdBanner {...props} />

      <FourthBanner {...props} />

      <FifthBanner {...props} />

      <SixthBanner {...props} />

      <NewsProducts {...props} />

      <HeaderRecommend />
    </View>
  );
};

const HomeAndPets = (props) => {
  return (
    <RecommendProducts
      HeaderComponent={<HeaderComponent {...props} />}
      {...props}
    />
  );
};

export const screenOptions = (navData) => {
  return {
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
