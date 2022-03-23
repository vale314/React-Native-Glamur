import React from "react";
import { View, Dimensions, StyleSheet, FlatList } from "react-native";
import CardImg from "../../UI/CardImg";
import FlatListProductsHorizontal from "../../UI/FlatListProductsHorizontal";

const { width, height } = Dimensions.get("screen");

const dataBrands = [
  {
    id: 1,
    img: "https://i.imgur.com/aDaPzYz.png",
    categorie: "Abrigos",
    query: "abrigos",
  },
  {
    id: 2,
    img: "https://i.imgur.com/K04kqOD.png",
    categorie: "Sudaderas",
    query: "sudaderas",
  },
  {
    id: 3,
    img: "https://i.imgur.com/uzBkCph.png",
    categorie: "Camisetas",
    query: "camisetas",
  },
  {
    id: 4,
    img: "https://i.imgur.com/KpW1ztS.png",
    categorie: "Pants",
    query: "pants",
  },
  {
    id: 5,
    img: "https://i.imgur.com/ZvPVZrV.png",
    categorie: "Vaqueros",
    query: "vaqueros",
  },
  {
    id: 6,
    img: "https://i.imgur.com/j5OXbKn.png",
    categorie: "Pantalones",
    query: "pantalones",
  },
  {
    id: 7,
    img: "https://i.imgur.com/UKqtfjD.png",
    categorie: "Conjuntos",
    query: "conjuntos",
  },
  {
    id: 8,
    img: "https://i.imgur.com/UwpDwFB.png",
    categorie: "Deporte",
    query: "deporte",
  },
  {
    id: 8,
    img: "https://i.imgur.com/MqeXzei.png",
    categorie: "Vaqueros",
    query: "vaqueros",
  },
];

const Men = (props) => {
  const { navigation } = props;
  const onPress = (e, item) => {
    navigation.navigate("ResultNavigator", {
      title: item.categorie,
      store: false,
      query: item.query,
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
    display: "flex",
  },

  productNews: {
    backgroundColor: "white",
    marginLeft: 10,
  },

  touchable: {},
});

export default Men;
