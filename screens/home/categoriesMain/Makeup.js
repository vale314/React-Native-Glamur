import React from "react";
import { SafeAreaView, StyleSheet, View, ScrollView, Text } from "react-native";

import FifthBanner from "../../../components/home/categoriesMain/makeup/FifthBanner";
import FirstBanner from "../../../components/home/categoriesMain/makeup/FirstBanner";
import FlashListProducts from "../../../components/home/categoriesMain/makeup/FlashListProducts";
import FourthBanner from "../../../components/home/categoriesMain/makeup/FourthBanner";
import NewsProducts from "../../../components/home/categoriesMain/makeup/NewsProducts";
import SecondBanner from "../../../components/home/categoriesMain/makeup/SecondBanner";
import SixthBanner from "../../../components/home/categoriesMain/makeup/SixthBanner";
import SubcategoriesHome from "../../../components/home/categoriesMain/makeup/Subcategories";
import ThirdBanner from "../../../components/home/categoriesMain/makeup/ThirdBanner";
import RecommendProducts from "../../../components/home/categoriesMain/makeup/RecommendProducts";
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

const Makeup = (props) => {
  return (
    <RecommendProducts
      HeaderComponent={<HeaderComponent {...props} />}
      {...props}
    />
  );
};

export const screenOptions = (navData) => {
  return {
    title: "Belleza",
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

export default Makeup;
