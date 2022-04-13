import React, { useState, useEffect } from "react";
import { View, Dimensions, StyleSheet, FlatList } from "react-native";
import { fetchJson } from "../../../../utils/fetchApi";
import CardImg from "../../../UI/CardImg";
import FlatListProductsHorizontal from "../../../UI/FlatListProductsHorizontal";

const { width, height } = Dimensions.get("screen");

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

const BrandFlexList = (props) => {
  const { navigation } = props;
  const [dataBrands, setDataBrands] = useState([]);

  useEffect(() => {
    fetchJson("/api/brand", "GET")
      .then((res) => {
        const { result } = res;

        if (result.length > 0) {
          setDataBrands(result);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPress = (e, item) => {
    navigation.navigate("ResultNavigator", {
      title: item.brand,
      store: 0,
      query: `${item.brand}`,
    });
  };

  return (
    <FlatListProductsHorizontal
      data={dataBrands}
      title={""}
      subtitle={""}
      titleVieMore={""}
      currency={""}
      onPressMore={onPress}
      onPress={onPress}
      onPressTitle={onPress}
      viewTitle={styles.viewTitle}
      productNewsMoreImgBackground={styles.productNewsMoreImgBackground}
      productNewsMoreTitle={styles.productNewsMoreTitle}
      productNewsPrice={styles.productNewsPrice}
      productNews={styles.productNews}
      resizeMode={"cover"}
      width={width * 0.39}
      height={height * 0.24}
    />
  );
};

const styles = StyleSheet.create({
  viewTitle: {
    display: "none",
  },

  productNewsMoreImgBackground: {
    display: "none",
  },

  productNewsMoreTitle: {
    display: "none",
  },

  productNewsPrice: {
    display: "none",
  },

  productNews: {
    backgroundColor: "white",
    marginLeft: 10,
  },

  touchable: {},
});

export default BrandFlexList;
