import React from "react";
import { StyleSheet, Dimensions, View } from "react-native";

import Subcategories from "../UI/Subcategories";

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

{
  /* <FlatList
            data={dataCategories}
            keyExtractor={(_, i) => {
              i.toString();
            }}
            horizontal
            pagingEnabled
            renderItem={({ item }) => (
              <View key="{item}">
                <ButtonCategories title={item} active={true} />
              </View>
            )}
          /> */
}

const SubcategoriesHome = () => {
  const onPress = (e, categorie) => {
    console.log(categorie);
  };

  return (
    <View style={styles.subCategoriesView}>
      <Subcategories
        data={dataSubCategories}
        titleSubCategoria={styles.titleSubCategoria}
        flatListSubCategories={styles.flatListSubCategories}
        resizeMode={"cover"}
        height={width * 0.15}
        title={"Compra Por Categoría"}
        width={width * 0.15}
        onPress={onPress}
      />

      <Subcategories
        data={dataSubCategories}
        flatListSubCategories={styles.flatListSubCategories}
        resizeMode={"cover"}
        height={width * 0.15}
        width={width * 0.15}
        onPress={onPress}
      />
    </View>
  );
};

export default SubcategoriesHome;

const styles = StyleSheet.create({
  subCategoriesView: {
    marginTop: 5,
    marginBottom: 15,
    marginLeft: 15,
  },

  titleSubCategoria: {
    textAlign: "center",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },

  flatListSubCategories: {
    marginBottom: 0,
  },
});
