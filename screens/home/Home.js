import React from "react";
import { SafeAreaView, StyleSheet, View, ScrollView } from "react-native";

import ImagesCarouselMain from "../../components/home/ImagesCarouselMain";
import SubcategoriesHome from "../../components/home/SubcategoriesHome";
import SecondBanner from "../../components/home/SecondBanner";
import FlashListProductsHome from "../../components/home/FlashListProductsHome";
import FirstBanner from "../../components/home/FirstBanner";
import TwoCardsHome from "../../components/home/TwoCardsHome";
import BrandHeader from "../../components/home/BrandHeader";
import BrandFlexList from "../../components/home/BrandFlexList";
import ThirdBanner from "../../components/home/ThirdBanner";
import NewsProducts from "../../components/home/NewsProducts";
import GlamurCampaingsBanners from "../../components/home/GlamurCampaingsBanners";
import RecommendProducts from "../../components/home/RecommendProducts";

const Home = (props) => {
  
  // console.log(props.navigation.getState())

  return (
    <View style={styles.view} showsVerticalScrollIndicator={false} nestedScrollEnabled={true}>
      <ScrollView>
        <SafeAreaView contentContainerStyle={styles.container}>
          <ImagesCarouselMain />

          <FirstBanner />

          <SubcategoriesHome />

          <SecondBanner />

          <FlashListProductsHome />

          <TwoCardsHome />

          <BrandHeader />

          <BrandFlexList />

          <ThirdBanner />

          <NewsProducts />

          <GlamurCampaingsBanners />

          <RecommendProducts />
        </SafeAreaView>
      </ScrollView>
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
  view: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default Home;
