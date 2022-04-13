import React, { useEffect, useState } from "react";
import { Dimensions, View } from "react-native";
import { concatUrlAtrr } from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";

import SubCategoriesTwoList from "../../../UI/SubCategoriesTwoList";

const { width } = Dimensions.get("screen");

const dataSubCategories = [
  {
    categorie: "Camisetas",
    img: "https://i.imgur.com/ZNVBXkg.png",
    id: 1,
  },
  {
    categorie: "Blusas",
    img: "https://i.imgur.com/68jNZTX.png",
    id: 2,
  },
];

const SubcategoriesHome = (props) => {
  const { navigation, categorie } = props;
  const [dataSubCategories, setdataSubCategories] = useState([]);

  useEffect(() => {
    fetchJson("/api/categorie?pageCategorie=curvy", "GET")
      .then((res) => {
        if (res.result.length > 0) {
          let updateArr = concatUrlAtrr(res.result, "nameFileIcon", "img");

          setdataSubCategories(updateArr);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPress = (e, item) => {
    console.log(item);
    navigation.navigate("ResultNavigator", {
      title: item.categorie,
      store: 0,
      query: `${item.categorie}&pageCategorie=${item.pageCategorie}`,
    });
  };

  return dataSubCategories.length > 0 ? (
    <SubCategoriesTwoList
      data={dataSubCategories}
      height={width * 0.15}
      width={width * 0.15}
      onPress={onPress}
      title={"Compra Por Categoría"}
    />
  ) : (
    <View></View>
  );
};

export default SubcategoriesHome;
