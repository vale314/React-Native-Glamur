import React from "react";
import { StyleSheet, Dimensions, View, Text } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import FlatList2ColVertical from "../UI/FlatList2ColVertical";

const { width, height } = Dimensions.get("screen");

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

const RecommendProducts = () => {
  const onPress = (e, id) => {
    console.log(id);
  };

  return (
    <View style={styles.productsRecommend}>
      <Text style={styles.titleRecommend}>
        <Ionicons name={"color-filter"} size={12} color={"black"} />
        &nbsp;Recomendados&nbsp;
        <Ionicons name={"color-filter"} size={12} color={"black"} />
      </Text>

      <FlatList2ColVertical
        data={dataRecommendProducts}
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

  productsRecommend: {
    marginTop: 30,
    flex: 1,
    marginBottom: 25,
    backgroundColor: "#F0F0F0",
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 15,
  },

  titleRecommend: {
    textAlign: "center",
    fontSize: width * 0.04,
    fontWeight: "bold",
    paddingTop: 15,
    paddingBottom: 25,
  },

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
});

export default RecommendProducts;
