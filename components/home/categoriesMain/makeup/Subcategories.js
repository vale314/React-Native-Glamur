import React, { useEffect, useState } from "react";
import { Dimensions } from "react-native";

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
  {
    categorie: "Vestidos",
    img: "https://i.imgur.com/rw8QJye.png",
    id: 3,
  },
  {
    categorie: "Lenceria Y\n Pijamas",
    img: "https://i.imgur.com/1Ak2qCh.png",
    id: 4,
  },
  {
    categorie: "Top sin\n mangas",
    img: "https://i.imgur.com/iPtLfuY.png",
    id: 5,
  },
  {
    categorie: "Conjuntos",
    img: "https://i.imgur.com/YJ8x4UH.png",
    id: 6,
  },
  {
    categorie: "Faldas",
    img: "https://i.imgur.com/14G4U9n.png",
    id: 7,
  },
  {
    categorie: "Pantalones",
    img: "https://i.imgur.com/T4vMLXe.png",
    id: 8,
  },
];

const SubcategoriesHome = (props) => {
  const onPress = (e, categorie) => {
    console.log(categorie);
  };

  return (
    <SubCategoriesTwoList
      data={dataSubCategories}
      height={width * 0.15}
      width={width * 0.15}
      onPress={onPress}
      title={"Compra Por Categoría"}
    />
  );
};

export default SubcategoriesHome;
