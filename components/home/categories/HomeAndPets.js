import React from "react";
import { View, Dimensions, StyleSheet, FlatList } from "react-native";
import CardImg from "../../UI/CardImg";
import FlatListProductsHorizontal from "../../UI/FlatListProductsHorizontal";

const { width, height } = Dimensions.get("screen");

const dataBrands = [
  {
    id: 1,
    img: "https://i.imgur.com/aDaPzYz.png",
    categorie: "Dormitorio",
    query: "dormitorio",
  },
  {
    id: 2,
    img: "https://i.imgur.com/K04kqOD.png",
    categorie: "Cocina",
    query: "cocina",
  },
  {
    id: 3,
    img: "https://i.imgur.com/uzBkCph.png",
    categorie: "Baño",
    query: "baño",
  },
  {
    id: 4,
    img: "https://i.imgur.com/KpW1ztS.png",
    categorie: "Sala",
    query: "sala",
  },
  {
    id: 5,
    img: "https://i.imgur.com/ZvPVZrV.png",
    categorie: "Exterior",
    query: "exterior",
  },
  {
    id: 6,
    img: "https://i.imgur.com/j5OXbKn.png",
    categorie: "Cojines",
    query: "cojines",
  },
  {
    id: 7,
    img: "https://i.imgur.com/UKqtfjD.png",
    categorie: "Decoracion",
    query: "decoracion",
  },
  {
    id: 8,
    img: "https://i.imgur.com/UwpDwFB.png",
    categorie: "Mural",
    query: "mural",
  },
  {
    id: 8,
    img: "https://i.imgur.com/MqeXzei.png",
    categorie: "Cortinas",
    query: "cortinas",
  },
];

const HomeAndPets = (props) => {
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

export default HomeAndPets;
