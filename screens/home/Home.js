import React, { useEffect } from "react";
import { SafeAreaView, StyleSheet, View, ScrollView } from "react-native";
import { useSelector } from "react-redux";

import ImagesCarouselMain from "../../../components/home/ImagesCarouselMain";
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

const dataSubCategories = [
  {
    categorie: "Camisetas",
    img: "https://i.imgur.com/ZNVBXkg.png",
    id: 1,
  },
  {
    categorie: "Blusas",
    img: "https://i.imgur.com/68jNZTX.png",
    id: 2,
  },
  {
    categorie: "Vestidos",
    img: "https://i.imgur.com/rw8QJye.png",
    id: 3,
  },
  {
    categorie: "Lenceria Y\n Pijamas",
    img: "https://i.imgur.com/1Ak2qCh.png",
    id: 4,
  },
  {
    categorie: "Top sin\n mangas",
    img: "https://i.imgur.com/iPtLfuY.png",
    id: 5,
  },
  {
    categorie: "Conjuntos",
    img: "https://i.imgur.com/YJ8x4UH.png",
    id: 6,
  },
  {
    categorie: "Faldas",
    img: "https://i.imgur.com/14G4U9n.png",
    id: 7,
  },
  {
    categorie: "Pantalones",
    img: "https://i.imgur.com/T4vMLXe.png",
    id: 8,
  },
];

const dataFlashProducts = [
  {
    id: 1,
    img: "https://i.imgur.com/lpsLZME.png",
    price: "140.08",
    priceOld: "170.00",
  },
  {
    id: 2,
    img: "https://i.imgur.com/YWdCM1x.png",
    price: "230.08",
    priceOld: "290.00",
  },
  {
    id: 3,
    img: "https://i.imgur.com/Vswe4c2.jpg",
    price: "240.08",
    priceOld: "370.00",
  },
  {
    id: 4,
    img: "https://i.imgur.com/eArIOli.jpg",
    price: "390.08",
    priceOld: "470.00",
  },
  {
    id: 5,
    img: "https://i.imgur.com/TLkDsXz.jpg",
    price: "40.08",
    priceOld: "70.00",
  },
  {
    id: 6,
    img: "https://i.imgur.com/0ElsAaE.jpg",
    price: "223.08",
    priceOld: "240.00",
  },
  {
    id: 7,
    img: "https://i.imgur.com/heiwNWd.jpg",
    price: "530.08",
    priceOld: "790.00",
  },
  {
    id: 8,
    img: "https://i.imgur.com/YHiScQZ.jpg",
    price: "440.08",
    priceOld: "970.00",
  },
];

const dataBrands = [
  {
    id: 1,
    img: "https://i.imgur.com/aDaPzYz.png",
    brand: "SHEGLAM",
  },
  {
    id: 2,
    img: "https://i.imgur.com/K04kqOD.png",
    brand: "MOTF",
  },
  {
    id: 3,
    img: "https://i.imgur.com/uzBkCph.png",
    brand: "EMERY ROSE",
  },
  {
    id: 4,
    img: "https://i.imgur.com/KpW1ztS.png",
    brand: "DAZY",
  },
  {
    id: 5,
    img: "https://i.imgur.com/ZvPVZrV.png",
    brand: "CUCCO",
  },
  {
    id: 6,
    img: "https://i.imgur.com/j5OXbKn.png",
    brand: "LUVLETTE",
  },
  {
    id: 7,
    img: "https://i.imgur.com/UKqtfjD.png",
    brand: "PETSIN",
  },
  {
    id: 8,
    img: "https://i.imgur.com/UwpDwFB.png",
    brand: "SLOWW SUNDAY",
  },
  {
    id: 8,
    img: "https://i.imgur.com/MqeXzei.png",
    brand: "GLOWMODE",
  },
];

const Home = (props) => {
  const { navigation } = props;

  const active = useSelector(
    (state) => state.navigation.current_page_home_categories
  );

  useEffect(() => {
    console.log("Active Home: " + active);
  }, [active]);

  return (
    <View style={styles.view}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        <SafeAreaView contentContainerStyle={styles.container}>
          <ImagesCarouselMain {...props} />

          <FirstBanner
            {...props}
            srcImage={"https://i.imgur.com/KRGGpyK.png"}
          />

          <SubcategoriesHome {...props} dataSubCategories={dataSubCategories} />

          <SecondBanner
            {...props}
            srcImage={"https://i.imgur.com/8Ww2tGM.png"}
          />

          <FlashListProductsHome
            {...props}
            dataFlashProducts={dataFlashProducts}
          />

          <TwoCardsHome
            {...props}
            cards={[
              {
                srcImage: "https://i.imgur.com/WXVJQiW.png",
                title: "Liquidacion",
              },
              {
                srcImage: "https://i.imgur.com/kP34ExV.png",
                title: "50% De Descuento",
              },
            ]}
          />

          <BrandHeader
            {...props}
            srcImage={"https://i.imgur.com/t2FsTKx.png"}
          />

          <BrandFlexList {...props} dataBrands={dataBrands} />

          <ThirdBanner
            {...props}
            srcImage={"https://i.imgur.com/gQSnsjS.png"}
          />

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
    // title: "Overview",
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
