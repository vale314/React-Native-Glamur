import React, { useState, useEffect } from "react";
import { StyleSheet, Dimensions } from "react-native";

import { fetchJson } from "../../../../utils/fetchApi";

import FlatListProductsHorizontal from "../../../UI/FlatListProductsHorizontal";

const { width, height } = Dimensions.get("screen");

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

// Tamano de img de flatList and ViewMore
var widthImg = width * 0.29;
var heightImg = height * 0.2;

const NewsProducts = (props) => {
  const { navigation } = props;
  const [dataNewsProducts, setDataNewsProducts] = useState([]);

  useEffect(() => {
    fetchJson("/api/search", "GET")
      .then((res) => {
        const { result } = res;
        if (result.length > 0) {
          setDataNewsProducts(result);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPressMore = (e) => {
    navigation.navigate("ResultNavigator", {
      title: "",
      store: 0,
      query: ``,
    });
  };

  const onPress = (e, item) => {
    navigation.navigate("ProductNavigator", {
      productId: item.id,
    });
  };

  const onPressTitle = () => {
    console.log("T");
  };

  return (
    <FlatListProductsHorizontal
      title={"Novedades"}
      data={dataNewsProducts}
      subtitle={"Ver todo"}
      viewTitle={styles.viewTitle}
      onPressMore={onPressMore}
      onPress={onPress}
      onPressTitle={onPressTitle}
      productNewsMoreImgBackground={styles.productNewsMoreImgBackground}
      productNewsMoreTitle={styles.productNewsMoreTitle}
      newsTextMain={styles.newsTextMain}
      productNewsPrice={styles.productNewsPrice}
      imgBackground={"https://i.imgur.com/sbSDXJP.png"}
      currency={"$MXN"}
      width={widthImg}
      height={heightImg}
      resizeMode={"cover"}
      titleVieMore={"Ver todo"}
    />
  );
};

const styles = StyleSheet.create({
  viewTitle: {},

  productNewsMoreImgBackground: {
    width: widthImg,
    height: heightImg,
  },

  productNewsMoreTitle: {
    fontSize: width * 0.036,
  },

  newsTextMain: {
    fontSize: width * 0.03,
  },

  productNewsPrice: {
    fontSize: width * 0.028,
  },
});

export default NewsProducts;
