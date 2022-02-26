import React, { useEffect } from "react";
import { StyleSheet, Dimensions, View, Text, LogBox } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import FlatList2ColVertical from "../UI/FlatList2ColVertical";

const { width, height } = Dimensions.get("screen");

const dataRecommendProductsProduct = [
  {
    id: 10,
    img: "https://i.imgur.com/yAdsj5q.png",
    price: "1,498.00",
  },
  {
    id: 20,
    img: "https://i.imgur.com/BiRttSD.png",
    price: "165",
  },
  {
    id: 30,
    img: "https://i.imgur.com/sbSDXJP.png",
    price: "390",
  },
  {
    id: 40,
    img: "https://i.imgur.com/oTKMLWO.png",
    price: "390",
  },
  {
    id: 50,
    img: "https://i.imgur.com/TSur9xm.png",
    price: "328",
  },
  {
    id: 60,
    img: "https://i.imgur.com/FCeIufY.png",
    price: "454",
  },
  {
    id: 70,
    img: "https://i.imgur.com/i4ookYe.png",
    price: "348",
  },
  {
    id: 80,
    img: "https://i.imgur.com/ZEthunu.png",
    price: "404",
  },
  {
    id: 90,
    img: "https://i.imgur.com/OGTswXR.png",
    price: "284",
  },
  {
    id: 100,
    img: "https://i.imgur.com/YoL2QCc.png",
    price: "292",
  },
];

const RecommendProductsProduct = (props) => {
  const { tags } = props;

  useEffect(() => {
    LogBox.ignoreLogs([
      "VirtualizedLists should never be nested",
      "Encountered two children with the same key",
    ]);
  }, []);

  const onPress = (e, id) => {
    console.log(id);
  };

  return (
    <View style={styles.productsRecommend}>
      <Text style={styles.titleRecommend}>Talvez te interese</Text>

      <FlatList2ColVertical
        data={dataRecommendProductsProduct}
        justifyContent={"space-between"}
        width={width * 0.45}
        height={height * 0.24}
        productRecommend={styles.productRecommend}
        resizeMode={"cover"}
        productRecommendPrice={styles.productRecommendPrice}
        productRecommendAux={styles.productRecommendAux}
        subTitle={"Descuento 60%"}
        onPress={onPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  productRecommend: {
    width: width * 0.45,
    height: height * 0.28,
  },

  productRecommendPrice: {
    fontSize: width * 0.036,
  },

  productRecommendAux: {
    fontSize: width * 0.03,
    display: "none",
  },

  productsRecommend: {
    flex: 1,
    marginBottom: 25,
    backgroundColor: "white",
    paddingBottom: 15,
  },

  titleRecommend: {
    textAlign: "left",
    fontSize: width * 0.033,
    fontWeight: "bold",
    paddingTop: 15,
    paddingBottom: 15,
    textTransform: "capitalize",
  },
});

export default RecommendProductsProduct;
