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

const Makeup = (props) => {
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
