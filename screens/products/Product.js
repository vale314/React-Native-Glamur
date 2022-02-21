import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

import ImagesCarouselProducts from "../../components/products/ImagesCarousel";
import Title from "../../components/products/Title";
import Price from "../../components/products/Price";
import Size from "../../components/products/Size";
import Dividers from "../../components/UI/Dividers";
import ShippingInfo from "../../components/products/ShippingInfo";
import PolicyReturns from "../../components/products/PolicyReturns";
import Guarantee from "../../components/products/Guarantee";
import Description from "../../components/products/Description";
import SizeGuide from "../../components/products/SizeGuide";
import ExampleModel from "../../components/products/ExampleModel";

const { width, height } = Dimensions.get("screen");

const product = {
  title: "Glammur self tie backless frill cami dress",
  img: "https://i.imgur.com/Quzh9te.png",
  price: 396.0,
  currency: "$MXN",
  sizes: ["XS", "S", "M", "L"],
  tags: ["#rayon", "#regular fit", "#flouce"],
  imgArray: [
    "https://i.imgur.com/1h0zvIR.jpg",
    "https://i.imgur.com/5y4ZTQo.jpg",
    "https://i.imgur.com/mdISzri.jpg",
    "https://i.imgur.com/xvMffB2.jpg",
    "https://i.imgur.com/QmtoAWp.jpg",
  ],
};

const Product = (props) => {
  const { params } = props.route;

  const [currentSize, setCurrentSize] = useState("");

  const onPressSizes = (size) => {
    setCurrentSize(size);
  };

  useEffect(() => {
    console.log("Producto: " + params.productId);

    //if params doest exist return 404
    if (params == undefined || !params.hasOwnProperty("productId")) {
      props.navigation.navigate("Product404Navigator");
      return null;
    }
  }, []);

  return (
    <View style={styles.view}>
      <ScrollView>
        <View style={styles.viewImagesCarouselProducts}>
          <ImagesCarouselProducts imgArray={product.imgArray} {...props} />
        </View>
        <View style={styles.viewTitle}>
          <Title title={product.title} />
          <Price price={product.price} currency={product.currency} />
          <Size
            onPressSizes={onPressSizes}
            currentSize={currentSize}
            sizes={product.sizes}
          />
        </View>
        <Dividers />
        <View style={styles.viewTitle}>
          <ShippingInfo />
        </View>

        <Dividers style={styles.subDividers1} />
        <View style={styles.viewTitle}>
          <PolicyReturns />
        </View>

        <Dividers style={styles.subDividers1} />
        <View style={styles.viewTitle}>
          <Guarantee />
        </View>

        <Dividers style={styles.subDividers1} />
        <View style={styles.viewTitle}>
          <Description tags={product.tags} />
        </View>

        <Dividers style={styles.subDividers1} />
        <View style={styles.viewTitle}>
          <SizeGuide tags={product.tags} />
        </View>

        <Dividers style={styles.subDividers1} />
        <View style={styles.viewTitle}>
          <ExampleModel tags={product.tags} />
        </View>

        <Dividers />
      </ScrollView>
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
    // backgroundColor: "green",
  },

  viewTitle: {
    marginHorizontal: 12,
    paddingBottom: height * 0.011,
  },

  subDividers1: {
    height: height * 0.003,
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
