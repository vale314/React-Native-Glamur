import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  View,
  ScrollView,
  Text,
  ActivityIndicator,
} from "react-native";
import { useSelector } from "react-redux";
import AppLoading from "expo-app-loading";

import ImagesCarousel from "../../../components/home/women/ImagesCarousel";
import SubcategoriesHome from "../../../components/home/women/Subcategories";
import SecondBanner from "../../../components/home/women/SecondBanner";
import FlashListProducts from "../../../components/home/women/FlashListProducts";
import FirstBanner from "../../../components/home/women/MiniBanner";
import TwoCardsHome from "../../../components/home/women/TwoCardsHome";
import BrandHeader from "../../../components/home/women/BrandHeader";
import BrandFlexList from "../../../components/home/women/BrandFlexList";
import ThirdBanner from "../../../components/home/women/ThirdBanner";
import NewsProducts from "../../../components/home/women/NewsProducts";
import GlamurCampaingsBanners from "../../../components/home/women/GlamurCampaingsBanners";
import RecommendProducts from "../../../components/home/RecommendProducts";

const Women = (props) => {
  // Usado solo cuando se sepa utilizar la carga por pestaña adecuada de
  // momento se cargara todas las ventanas de categories completas

  // const [isActiveComponent, setIsActiveComponent] = useState(false);

  // const active = useSelector(
  //   (state) => state.navigation.current_page_home_categories
  // );

  // useEffect(() => {
  //   console.log("active: " + active);
  //   setIsActiveComponent(active == 0);
  // }, [active]);

  // if (!isActiveComponent) {
  //   return (
  //     <View style={[styles.containers]}>
  //       <ActivityIndicator />
  //     </View>
  //   );
  // }

  return (
    <View style={styles.view}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        <SafeAreaView contentContainerStyle={styles.container}>
          <ImagesCarousel {...props} />

          <FirstBanner {...props} />

          <SubcategoriesHome {...props} />

          <SecondBanner {...props} />

          <FlashListProducts {...props} />

          <TwoCardsHome {...props} />

          <BrandHeader {...props} />

          <BrandFlexList {...props} />

          <ThirdBanner {...props} />

          <NewsProducts {...props} />

          <GlamurCampaingsBanners {...props} />

          <RecommendProducts {...props} />
        </SafeAreaView>
      </ScrollView>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,

    title: "Women",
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

export default Women;
