import React from "react";
import { SafeAreaView, StyleSheet, View, ScrollView, Text } from "react-native";
import FifthBanner from "../../../components/home/curvy/FifthBanner";

import FirstBanner from "../../../components/home/curvy/FirstBanner";
import FlashListProducts from "../../../components/home/curvy/FlashListProducts";
import FourthBanner from "../../../components/home/curvy/FourthBanner";
import NewsProducts from "../../../components/home/curvy/NewsProducts";
import SecondBanner from "../../../components/home/curvy/SecondBanner";
import SixthBanner from "../../../components/home/curvy/SixthBanner";
import SubcategoriesHome from "../../../components/home/curvy/Subcategories";
import ThirdBanner from "../../../components/home/curvy/ThirdBanner";

const Curvy = (props) => {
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
      </ScrollView>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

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
