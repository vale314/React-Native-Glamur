import React from "react";
import { SafeAreaView, StyleSheet, View, ScrollView, Text } from "react-native";

import FifthBanner from "../../../components/home/categoriesMain/men/FifthBanner";
import FirstBanner from "../../../components/home/categoriesMain/men/FirstBanner";
import FlashListProducts from "../../../components/home/categoriesMain/men/FlashListProducts";
import FourthBanner from "../../../components/home/categoriesMain/men/FourthBanner";
import NewsProducts from "../../../components/home/categoriesMain/men/NewsProducts";
import SecondBanner from "../../../components/home/categoriesMain/men/SecondBanner";
import SixthBanner from "../../../components/home/categoriesMain/men/SixthBanner";
import SubcategoriesHome from "../../../components/home/categoriesMain/men/Subcategories";
import ThirdBanner from "../../../components/home/categoriesMain/men/ThirdBanner";
import RecommendProducts from "../../../components/home/categoriesMain/men/RecommendProducts";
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

const Men = (props) => {
  return (
    <RecommendProducts
      HeaderComponent={<HeaderComponent {...props} />}
      {...props}
    />
  );
};

export const screenOptions = (navData) => {
  return {
    title: "Hombre",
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

export default Men;
