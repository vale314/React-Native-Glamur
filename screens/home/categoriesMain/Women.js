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
import { useDispatch } from "react-redux";

import ImagesCarousel from "../../../components/home/categoriesMain/women/ImagesCarousel";
import SubcategoriesHome from "../../../components/home/categoriesMain/women/Subcategories";
import SecondBanner from "../../../components/home/categoriesMain/women/SecondBanner";
import FlashListProducts from "../../../components/home/categoriesMain/women/FlashListProducts";
import FirstBanner from "../../../components/home/categoriesMain/women/MiniBanner";
import TwoCardsHome from "../../../components/home/categoriesMain/women/TwoCardsHome";
import BrandHeader from "../../../components/home/categoriesMain/women/BrandHeader";
import BrandFlexList from "../../../components/home/categoriesMain/women/BrandFlexList";
import ThirdBanner from "../../../components/home/categoriesMain/women/ThirdBanner";
import NewsProducts from "../../../components/home/categoriesMain/women/NewsProducts";
import GlamurCampaingsBanners from "../../../components/home/categoriesMain/women/GlamurCampaingsBanners";
import RecommendProducts from "../../../components/home/categoriesMain/women/RecommendProducts";

import * as adActions from "../../../store/actions/ad";

const Women = (props) => {
  const { navigation } = props;
  const dispatch = useDispatch();

  const adProps = useSelector((state) => state.ad);

  useEffect(() => {
    if (adProps.title != "") {
      setTimeout(() => {
        navigation.navigate("ResultNavigator", {
          title: adProps.title,
          store: adProps.store,
          query: adProps.query,
        });

        dispatch(adActions.removeParams());
      }, 1000);
    }
  }, [adProps]);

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

    title: "Mujer",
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
