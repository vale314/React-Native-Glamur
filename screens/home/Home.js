import React from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  TouchableHighlight,
  ImageBackground,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

import Colors from "../../constants/Colors";

import ButtonCategories from "../../components/shop/ButtonCategories";
import ImageBanner from "../../components/shop/ImageBanner";

const data = [
  "https://i.imgur.com/Quzh9te.png",
  "https://cdn.dribbble.com/users/3281732/screenshots/11192830/media/7690704fa8f0566d572a085637dd1eee.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/13130602/media/592ccac0a949b39f058a297fd1faa38e.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/9165292/media/ccbfbce040e1941972dbc6a378c35e98.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/11205211/media/44c854b0a6e381340fbefe276e03e8e4.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/7003560/media/48d5ac3503d204751a2890ba82cc42ad.jpg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/6727912/samji_illustrator.jpeg?compress=1&resize=1200x1200",
  "https://cdn.dribbble.com/users/3281732/screenshots/13661330/media/1d9d3cd01504fa3f5ae5016e5ec3a313.jpg?compress=1&resize=1200x1200",
];

const dataCategories = [
  "MUJER",
  "CURVY",
  "NIÑOS",
  "HOMBRE",
  "BELLEZA",
  "HOGAR + MASCOTAS",
];

const dataSubCategories = [
  {
    categorie: "Camisetas",
    img: "https://i.imgur.com/ZNVBXkg.png",
  },
  {
    categorie: "Blusas",
    img: "https://i.imgur.com/68jNZTX.png",
  },
  {
    categorie: "Vestidos",
    img: "https://i.imgur.com/rw8QJye.png",
  },
  {
    categorie: "Lenceria Y\n Pijamas",
    img: "https://i.imgur.com/1Ak2qCh.png",
  },
  {
    categorie: "Top sin\n mangas",
    img: "https://i.imgur.com/iPtLfuY.png",
  },
  {
    categorie: "Conjuntos",
    img: "https://i.imgur.com/YJ8x4UH.png",
  },
  {
    categorie: "Faldas",
    img: "https://i.imgur.com/14G4U9n.png",
  },
  {
    categorie: "Pantalones",
    img: "https://i.imgur.com/T4vMLXe.png",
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

const dataNewsProducts = [
  {
    id: 1,
    img: "https://i.imgur.com/yAdsj5q.png",
    price: "1,498.00",
  },
  {
    id: 2,
    img: "https://i.imgur.com/BiRttSD.png",
    price: "165",
  },
  {
    id: 3,
    img: "https://i.imgur.com/sbSDXJP.png",
    price: "390",
  },
  {
    id: 4,
    img: "https://i.imgur.com/oTKMLWO.png",
    price: "390",
  },
  {
    id: 5,
    img: "https://i.imgur.com/TSur9xm.png",
    price: "328",
  },
  {
    id: 6,
    img: "https://i.imgur.com/FCeIufY.png",
    price: "454",
  },
  {
    id: 7,
    img: "https://i.imgur.com/i4ookYe.png",
    price: "348",
  },
  {
    id: 8,
    img: "https://i.imgur.com/ZEthunu.png",
    price: "404",
  },
  {
    id: 9,
    img: "https://i.imgur.com/OGTswXR.png",
    price: "284",
  },
  {
    id: 10,
    img: "https://i.imgur.com/YoL2QCc.png",
    price: "292",
  },
];

const dataCampaingProducts = [
  {
    id: 1,
    img: "https://i.imgur.com/ONDsz5L.png",
  },
  {
    id: 2,
    img: "https://i.imgur.com/LPrG6zC.png",
  },
  {
    id: 3,
    img: "https://i.imgur.com/YI9o8Y9.png",
  },
  {
    id: 4,
    img: "https://i.imgur.com/y8qOhW5.png",
  },
  {
    id: 5,
    img: "https://i.imgur.com/4Nbnb7f.png",
  },
  {
    id: 6,
    img: "https://i.imgur.com/NNedysF.png",
  },
  {
    id: 7,
    img: "https://i.imgur.com/YThZM5F.png",
  },
];

const dataCampaingProducts2 = [
  {
    id: 1,
    img: "https://i.imgur.com/8K1RTZ0.png",
  },
  {
    id: 2,
    img: "https://i.imgur.com/J0zvGTJ.png",
  },
];

const dataRecommendProducts = [
  {
    id: 1,
    img: "https://i.imgur.com/yAdsj5q.png",
    price: "1,498.00",
  },
  {
    id: 2,
    img: "https://i.imgur.com/BiRttSD.png",
    price: "165",
  },
  {
    id: 3,
    img: "https://i.imgur.com/sbSDXJP.png",
    price: "390",
  },
  {
    id: 4,
    img: "https://i.imgur.com/oTKMLWO.png",
    price: "390",
  },
  {
    id: 5,
    img: "https://i.imgur.com/TSur9xm.png",
    price: "328",
  },
  {
    id: 6,
    img: "https://i.imgur.com/FCeIufY.png",
    price: "454",
  },
  {
    id: 7,
    img: "https://i.imgur.com/i4ookYe.png",
    price: "348",
  },
  {
    id: 8,
    img: "https://i.imgur.com/ZEthunu.png",
    price: "404",
  },
  {
    id: 9,
    img: "https://i.imgur.com/OGTswXR.png",
    price: "284",
  },
  {
    id: 10,
    img: "https://i.imgur.com/YoL2QCc.png",
    price: "292",
  },
];

const { width, height } = Dimensions.get("screen");

const imageW = width * 1;
const imageH = imageW * 0.9;

const Home = () => {
  return (
    <View style={styles.view}>
      <ScrollView>
        <SafeAreaView contentContainerStyle={styles.container}>
          {/* <FlatList
            data={dataCategories}
            keyExtractor={(_, i) => {
              i.toString();
            }}
            horizontal
            pagingEnabled
            renderItem={({ item }) => (
              <View key="{item}">
                <ButtonCategories title={item} active={true} />
              </View>
            )}
          /> */}

          {/* Images Principales Lista */}
          <FlatList
            data={data}
            keyExtractor={(_, i) => {
              i.toString();
            }}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <ImageBanner
                source={{ uri: item }}
                width={imageW}
                height={imageH}
                resizeMode={"cover"}
              />
            )}
          />

          {/* Oferta Principal */}
          <ImageBanner
            source={{ uri: "https://i.imgur.com/KRGGpyK.png" }}
            width={width * 1}
            height={imageW * 0.2}
            resizeMode={"cover"}
          />

          {/* Subcategorias Con Imagenes Lista 1 & 2 */}
          <View style={styles.subCategoriesView}>
            <Text style={styles.titleSubCategoria}>Compra Por Categoría</Text>

            <FlatList
              data={dataSubCategories}
              keyExtractor={(_, i) => {
                i.toString();
              }}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.flatListSubCategories}
              renderItem={({ item }) => (
                <ButtonCategories title={item.categorie} active={false}>
                  <ImageBanner
                    source={{ uri: item.img }}
                    width={width * 0.15}
                    height={imageW * 0.15}
                    resizeMode={"cover"}
                  />
                </ButtonCategories>
              )}
            />

            {/* Subcategorias Con Imagenes Lista 2 */}
            <FlatList
              data={dataSubCategories}
              keyExtractor={(_, i) => {
                i.toString();
              }}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.flatListSubCategories}
              renderItem={({ item }) => (
                <ButtonCategories title={item.categorie} active={false}>
                  <ImageBanner
                    source={{ uri: item.img }}
                    width={width * 0.15}
                    height={imageW * 0.15}
                    resizeMode={"cover"}
                  />
                </ButtonCategories>
              )}
            />
          </View>

          {/* Oferta Secundaria */}
          <TouchableHighlight
            style={styles.bannerOffers}
            onPress={() => console.log("Oferta Secundaria")}
            underlayColor="#fff"
          >
            <View>
              <Text style={styles.titleSubCategoria}>Oferta Del Día</Text>

              <ImageBanner
                source={{ uri: "https://i.imgur.com/8Ww2tGM.png" }}
                width={width * 1}
                height={imageW * 0.4}
                resizeMode={"cover"}
              />
            </View>
          </TouchableHighlight>

          {/* Ofertas Limitadas */}
          <View style={styles.productsFlash}>
            <View style={styles.viewTitleFlah}>
              <Text style={styles.titleFlash}>Ofertas Limitadas</Text>

              <Text style={styles.titleFlash}>Termina: </Text>
            </View>

            <View style={styles.rowProductFlash}>
              <FlatList
                data={dataFlashProducts}
                keyExtractor={(_, i) => {
                  _.id.toString();
                }}
                horizontal
                showsHorizontalScrollIndicator={false}
                ListFooterComponent={() => (
                  <View style={[styles.productFlashMore]}>
                    <Text style={styles.productFlashTitleMore}>
                      {"Ver Mas >"}
                    </Text>
                  </View>
                )}
                renderItem={({ item }) => (
                  <View style={styles.productFlash}>
                    <ImageBanner
                      source={{ uri: item.img }}
                      width={width * 0.3}
                      height={height * 0.14}
                      resizeMode={"cover"}
                    />
                    <Text style={styles.productFlashPrice}>
                      $MXN {item.price}
                    </Text>
                    <Text style={styles.productFlashNoPrice}>
                      $MXN {item.priceOld}
                    </Text>
                  </View>
                )}
              />
            </View>
          </View>

          {/* TwoCards */}
          <View style={styles.rowCards}>
            <ImageBanner
              source={{ uri: "https://i.imgur.com/WXVJQiW.png" }}
              width={width * 0.49}
              height={height * 0.18}
              resizeMode={"cover"}
            />

            <ImageBanner
              source={{ uri: "https://i.imgur.com/kP34ExV.png" }}
              width={width * 0.49}
              height={height * 0.18}
              resizeMode={"cover"}
            />
          </View>

          {/* BrandsHeader */}
          <View style={styles.brandsHeader}>
            <ImageBanner
              source={{ uri: "https://i.imgur.com/t2FsTKx.png" }}
              width={width * 1}
              height={height * 0.1}
              resizeMode={"cover"}
            />
          </View>

          {/* BrandsFlexList */}
          <View style={styles.brandsView}>
            <FlatList
              data={dataBrands}
              keyExtractor={(_, i) => {
                _.id.toString();
              }}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                // Celulares de bajo pixeles: width={width * 0.39} && height={height * 0.3}
                // Celulares de altos pixeles: width={width * 0.39} && height={height * 0.24}

                <View style={styles.productBrand}>
                  <ImageBanner
                    source={{ uri: item.img }}
                    width={width * 0.39}
                    height={height * 0.24}
                    resizeMode={"cover"}
                  />
                </View>
              )}
            />
          </View>

          {/* Oferta TERCIARIA */}
          <TouchableHighlight
            style={[styles.bannerOffers, styles.bannerOffersPadding]}
            onPress={() => console.log("Oferta Terciaria")}
            underlayColor="#fff"
          >
            <View>
              <Text style={styles.titleSubCategoria}>#OTOÑO</Text>

              <ImageBanner
                source={{ uri: "https://i.imgur.com/gQSnsjS.png" }}
                width={width * 1}
                height={imageW * 0.4}
                resizeMode={"cover"}
              />
            </View>
          </TouchableHighlight>

          {/* NewsProducts */}
          <View style={styles.newsRowViewMain}>
            <TouchableHighlight
              onPress={() => console.log("News Products")}
              underlayColor="#fff"
            >
              <View style={styles.newsRowView}>
                <Text style={styles.newsTextMain}> Novedades </Text>
                <Text style={styles.viewAllText}>
                  {" "}
                  Ver todo
                  <Ionicons
                    name={"chevron-forward-outline"}
                    size={12}
                    color={"black"}
                  />
                </Text>
              </View>
            </TouchableHighlight>
            <FlatList
              data={dataNewsProducts}
              keyExtractor={(_, i) => {
                _.id.toString();
              }}
              horizontal
              ListFooterComponent={() => (
                <View style={styles.productNewsMoreView}>
                  <ImageBackground
                    source={{ uri: "https://i.imgur.com/sbSDXJP.png" }}
                    resizeMode={"cover"}
                    style={styles.productNewsMoreImgBackground}
                  ></ImageBackground>
                  <Text style={styles.productNewsMoreTile}>{"Ver todo"}</Text>
                </View>
              )}
              renderItem={({ item }) => (
                <View style={styles.productNews}>
                  <ImageBanner
                    source={{ uri: item.img }}
                    width={width * 0.29}
                    height={height * 0.2}
                    resizeMode={"cover"}
                  />
                  <Text style={styles.productNewsPrice}>$MXN {item.price}</Text>
                </View>
              )}
            />
          </View>

          {/* GlamurCampaings */}
          <View>
            <TouchableHighlight
              style={[styles.bannerOffers, styles.bannerOffersPadding]}
              onPress={() => console.log("Banners Campaings Products")}
              underlayColor="#fff"
            >
              <Text style={styles.titleCampaings}>#GlamurCampaings</Text>
            </TouchableHighlight>

            <FlatList
              data={dataCampaingProducts}
              keyExtractor={(_, i) => {
                _.id.toString();
              }}
              pagingEnabled
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={styles.campaingView}>
                  <ImageBanner
                    source={{ uri: item.img }}
                    width={width * 1}
                    height={imageW * 0.4}
                    resizeMode={"cover"}
                  />
                </View>
              )}
            />
          </View>

          <View style={[styles.bannerOffers, styles.bannerOffersPadding]}>
            <FlatList
              data={dataCampaingProducts2}
              keyExtractor={(_, i) => {
                _.id.toString();
              }}
              pagingEnabled
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={styles.campaingView}>
                  <ImageBanner
                    source={{ uri: item.img }}
                    width={width * 1}
                    height={imageW * 0.4}
                    resizeMode={"cover"}
                  />
                </View>
              )}
            />
          </View>

          {/* Recommend */}
          <View style={styles.productsRecommend}>
            <Text style={styles.titleRecommend}>
              <Ionicons name={"color-filter"} size={12} color={"black"} />
              &nbsp;Recomendados&nbsp;
              <Ionicons name={"color-filter"} size={12} color={"black"} />
            </Text>

            <View style={styles.rowProductRecommend}>
              <FlatList
                data={dataRecommendProducts}
                keyExtractor={(_, i) => {
                  _.id.toString();
                }}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                renderItem={({ item }) => (
                  <View style={styles.productRecommend}>
                    <ImageBanner
                      source={{ uri: item.img }}
                      width={width * 0.45}
                      height={height * 0.24}
                      resizeMode={"cover"}
                    />
                    <Text style={styles.productRecommendPrice}>
                      $MXN {item.price}
                    </Text>

                    {/* Activar */}
                    {/* <Text style={styles.productRecommendAux}>
                      {"Descuento 60%"}
                    </Text> */}
                  </View>
                )}
              />
            </View>
          </View>

          <Text>
            Home Screen Home Screen Home Screen Home Screen Home Screen Home
            Screen Home Screen Home Screen Home Screen Home Screen Home Screen
            Home Screen Home Screen Home Screen Home Screen Home Screen Home
            Screen Home Screen Home Screen{" "}
          </Text>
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
  productRecommendAux: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "600",
    color: "#000000",
    fontSize: width * 0.03,
  },

  productRecommendPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
    color: "#000000",
    fontSize: width * 0.036,
  },

  productRecommend: {
    width: width * 0.45,
    height: height * 0.28,
    backgroundColor: "white",
    marginBottom: 10,
    borderRadius: 10,
  },

  rowProductRecommend: {
    flex: 1,
    flexDirection: "column",
  },

  titleRecommend: {
    textAlign: "center",
    fontSize: width * 0.04,
    fontWeight: "bold",
    paddingTop: 15,
    paddingBottom: 25,
  },

  productsRecommend: {
    marginTop: 30,
    flex: 1,
    marginBottom: 25,
    backgroundColor: "#F0F0F0",
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 15,
  },

  campaingView: {
    flex: 1,
    paddingLeft: 0,
  },

  titleCampaings: {
    textAlign: "center",
    fontSize: width * 0.04,
    fontWeight: "bold",
  },

  productNewsPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
    color: "black",
    fontSize: width * 0.028,
    marginTop: 5,
  },

  productNewsMoreView: {
    flex: 1,

    marginLeft: 10,
    marginRight: 10,
  },

  productNewsMoreImgBackground: {
    width: width * 0.29,
    height: height * 0.2,
    opacity: 0.3,
  },

  productNewsMoreTile: {
    textAlign: "center",
    fontWeight: "bold",
    color: "black",
    opacity: 1,
    fontSize: width * 0.036,
    position: "absolute",
    left: 33,
    top: 60,
  },

  productNews: {
    flex: 1,
    paddingLeft: 10,
  },

  viewAllText: {
    textAlign: "right",
    fontWeight: "600",
    fontSize: width * 0.026,
    opacity: 0.5,
    alignItems: "center",
  },

  newsTextMain: {
    textAlign: "left",
    fontSize: width * 0.03,
    fontWeight: "bold",
  },

  newsRowViewMain: {
    flex: 1,
    flexDirection: "column",
    marginBottom: 20,
  },

  newsRowView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 10,
  },

  bannerOffersPadding: {
    paddingTop: 15,
  },

  productBrand: {
    backgroundColor: "white",
    marginLeft: 10,
  },

  brandsView: {
    flex: 1,
    flexDirection: "row",
  },

  brandsHeader: {
    marginBottom: 10,
    marginTop: 10,
  },

  rowCards: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  productFlashNoPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "400",
    fontSize: width * 0.03,
    color: "black",
    opacity: 0.5,
    textDecorationLine: "line-through",
  },

  productFlashTitleMore: {
    textAlign: "center",
    fontWeight: "bold",
    color: "black",
    opacity: 0.8,
    fontSize: width * 0.036,
  },

  productFlashPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
    color: "#f26c11",
    fontSize: width * 0.036,
  },

  rowProductFlash: {
    flex: 1,
    flexDirection: "row",
  },

  productFlashMore: {
    height: height * 0.19,
    width: width * 0.3,
    backgroundColor: "#fdfcfc",
    marginLeft: 10,
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    marginRight: 10,
  },

  productFlash: {
    height: height * 0.19,
    width: width * 0.3,
    backgroundColor: "white",
    marginLeft: 10,
  },

  viewTitleFlah: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",

    flex: 1,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 17,
    paddingBottom: 10,
  },

  titleFlash: {
    textAlign: "left",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },

  productsFlash: {
    flex: 1,
    marginBottom: 25,
    backgroundColor: "pink",
    paddingLeft: 10,
    paddingBottom: 15,
  },

  bannerOffers: {
    marginTop: 5,
    paddingBottom: 15,
  },

  subCategoriesView: {
    marginTop: 5,
    marginBottom: 15,
    marginLeft: 15,
  },

  flatListSubCategories: {
    marginBottom: 5,
  },

  titleSubCategoria: {
    textAlign: "center",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },

  container: {
    flex: 1,
  },

  scrollView: {
    justifyContent: "center",
  },

  view: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default Home;
