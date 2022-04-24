import React, { useState, useEffect } from "react";
import { StyleSheet, Dimensions } from "react-native";

import { fetchJson } from "../../../../utils/fetchApi";

import FlatListProductsHorizontal from "../../../UI/FlatListProductsHorizontal";

const { width, height } = Dimensions.get("screen");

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
