import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

import ImagesCarouselProducts from "../../components/products/ImagesCarousel";

const data = {
  title: "",
  img: "https://i.imgur.com/Quzh9te.png",
  imgArray: [
    "https://i.imgur.com/Figa93l.jpg",
    "https://i.imgur.com/BiRttSD.png",
    "https://i.imgur.com/sbSDXJP.png",
    "https://i.imgur.com/oTKMLWO.png",
    "https://i.imgur.com/TSur9xm.png",
    "https://i.imgur.com/FCeIufY.png",
    "https://i.imgur.com/i4ookYe.png",
    "https://i.imgur.com/ZEthunu.png",
    "https://i.imgur.com/OGTswXR.png",
    "https://i.imgur.com/YoL2QCc.png",
  ],
};

const Product = (props) => {
  const { params } = props.route;

  useEffect(() => {
    //if params doest exist return 404
    if (params == undefined || !params.hasOwnProperty("productId")) {
      props.navigation.navigate("Product404Navigator");
      return null;
    }
  }, []);
  // props.navigation.setOptions({ headerShown: false, headerTitle: "Hola" });
  // console.log();
  console.log("Producto: " + params.productId);

  return (
    <View style={styles.view}>
      <View style={styles.viewImagesCarouselProducts}>
        <ImagesCarouselProducts imgArray={data.imgArray} {...props} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flex: 1,
  },

  viewImagesCarouselProducts: {
    flex: 0,
    flexDirection: "row",
  },
});

export const screenOptions = (navData) => {
  return {
    title: "",
    headerShown: true,
    headerTitleAlign: "center",

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Back"
          iconName={"chevron-back-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.goBack();
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton} left={true}>
        <Item
          title="Search"
          iconName={"cart-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            // navData.navigation.navigate("Search");
          }}
        />
        <Item
          title="Search"
          iconName={"ellipsis-horizontal-sharp"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            // navData.navigation.navigate("Search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default Product;
