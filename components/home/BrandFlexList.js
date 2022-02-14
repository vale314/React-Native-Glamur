import React from "react";
import { View, Dimensions, StyleSheet, FlatList } from "react-native";
import CardImg from "../UI/CardImg";
import ImageBanner from "../UI/ImageBanner";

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

const BrandFlexList = () => {
  const onPress = (e, id) => {
    console.log(id);
  };

  return (
    <View style={styles.brandsView}>
      <FlatList
        data={dataBrands}
        keyExtractor={(_, i) => {
          _.id.toString();
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          // Celulares de bajo pixeles: width={width * 0.39} && height={height * 0.3}
          // Celulares de altos pixeles: width={width * 0.39} && height={height * 0.24}

          <View style={styles.productBrand}>
            <ImageBanner
              touchable={styles.touchable}
              onPress={onPress}
              srcImage={item.img}
              resizeMode={"cover"}
              id={item.id}
              width={width * 0.39}
              height={height * 0.24}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  brandsView: {
    flex: 1,
    flexDirection: "row",
  },

  productBrand: {
    backgroundColor: "white",
    marginLeft: 10,
  },

  touchable: {},
});

export default BrandFlexList;
