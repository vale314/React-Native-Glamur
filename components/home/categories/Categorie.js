import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet } from "react-native";
import { concatUrlAtrr } from "../../../utils/concatUrl";
import { fetchJson } from "../../../utils/fetchApi";
import FlatListProductsHorizontal from "../../UI/FlatListProductsHorizontal";

const { width, height } = Dimensions.get("screen");

const dataBrands = [
  {
    id: 1,
    img: "https://i.imgur.com/aDaPzYz.png",
    categorie: "Vestidos",
    query: "Vestidos",
  },
  {
    id: 2,
    img: "https://i.imgur.com/K04kqOD.png",
    categorie: "Tops",
    query: "tops",
  },
  {
    id: 3,
    img: "https://i.imgur.com/uzBkCph.png",
    categorie: "Blusas",
    query: "blusas",
  },
  {
    id: 4,
    img: "https://i.imgur.com/KpW1ztS.png",
    categorie: "Camisetas",
    query: "camisetas",
  },
  {
    id: 5,
    img: "https://i.imgur.com/ZvPVZrV.png",
    categorie: "Comoda",
    query: "comoda",
  },
  {
    id: 6,
    img: "https://i.imgur.com/j5OXbKn.png",
    categorie: "Lenceria",
    query: "lenceria",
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
    categorie: "Sudaderas",
    query: "sudaderas",
  },
  {
    id: 8,
    img: "https://i.imgur.com/MqeXzei.png",
    categorie: "Jerseis",
    query: "jerseis",
  },
];

const Categorie = (props) => {
  const { navigation, categorie } = props;

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchJson(`/api/categorie/categorie?pageCategorie=${categorie}`, "GET")
      .then((res) => {
        // let updateArr = concarUrl(res.result);
        let updateArr = concatUrlAtrr(res.result, "nameFile", "img");

        setCategories(updateArr);
        // setCategories(res);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPress = (e, item) => {
    let query = item.query ? item.query : "";

    navigation.navigate("ResultNavigator", {
      title: item.categorie,
      store: 0,
      query: `${query.toLowerCase()}&pageCategorie=${categorie}`,
    });
  };

  return (
    <FlatListProductsHorizontal
      data={categories}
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

export default Categorie;
