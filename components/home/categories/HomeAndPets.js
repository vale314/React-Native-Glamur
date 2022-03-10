import React from "react";
import { View, Dimensions, StyleSheet, FlatList } from "react-native";
import CardImg from "../../UI/CardImg";
import FlatListProductsHorizontal from "../../UI/FlatListProductsHorizontal";

const { width, height } = Dimensions.get("screen");

const dataBrands = [
  {
    id: 1,
    img: "https://i.imgur.com/aDaPzYz.png",
    categorie: "SHEGLAM",
  },
  {
    id: 2,
    img: "https://i.imgur.com/K04kqOD.png",
    categorie: "MOTF",
  },
  {
    id: 3,
    img: "https://i.imgur.com/uzBkCph.png",
    categorie: "EMERY ROSE",
  },
  {
    id: 4,
    img: "https://i.imgur.com/KpW1ztS.png",
    categorie: "DAZY",
  },
  {
    id: 5,
    img: "https://i.imgur.com/ZvPVZrV.png",
    categorie: "CUCCO",
  },
  {
    id: 6,
    img: "https://i.imgur.com/j5OXbKn.png",
    categorie: "LUVLETTE",
  },
  {
    id: 7,
    img: "https://i.imgur.com/UKqtfjD.png",
    categorie: "PETSIN",
  },
  {
    id: 8,
    img: "https://i.imgur.com/UwpDwFB.png",
    categorie: "SLOWW SUNDAY",
  },
  {
    id: 8,
    img: "https://i.imgur.com/MqeXzei.png",
    categorie: "GLOWMODE",
  },
];

const HomeAndPets = (props) => {
  const onPress = (e, id) => {
    console.log(id);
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
