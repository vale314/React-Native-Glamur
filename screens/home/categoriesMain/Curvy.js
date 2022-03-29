import React from "react";
import { StyleSheet, View } from "react-native";

import FifthBanner from "../../../components/home/categoriesMain/curvy/FifthBanner";
import FirstBanner from "../../../components/home/categoriesMain/curvy/FirstBanner";
import FlashListProducts from "../../../components/home/categoriesMain/curvy/FlashListProducts";
import FourthBanner from "../../../components/home/categoriesMain/curvy/FourthBanner";
import NewsProducts from "../../../components/home/categoriesMain/curvy/NewsProducts";
import SecondBanner from "../../../components/home/categoriesMain/curvy/SecondBanner";
import SixthBanner from "../../../components/home/categoriesMain/curvy/SixthBanner";
import SubcategoriesHome from "../../../components/home/categoriesMain/curvy/Subcategories";
import ThirdBanner from "../../../components/home/categoriesMain/curvy/ThirdBanner";
import RecommendProducts from "../../../components/home/categoriesMain/curvy/RecommendProducts";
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

const Curvy = (props) => {
  return (
    <RecommendProducts
      HeaderComponent={<HeaderComponent {...props} />}
      {...props}
    />
  );
};

export const screenOptions = (navData) => {
  return {
    title: "Curvy",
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

export default Curvy;
