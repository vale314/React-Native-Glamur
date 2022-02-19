import React from "react";
import { FlatList, Dimensions } from "react-native";
import BannerImgText from "../UI/BannerImgText";

const { width, height } = Dimensions.get("screen");

const ImagesCarouselProducts = (props) => {
  const imgArray = props.imgArray;

  const onPress = (e, id) => {
    props.navigation.navigate("ProductImagesFullNavigator", {
      imgId: id,
      imgArray: imgArray,
    });
  };

  return (
    <FlatList
      data={props.imgArray}
      keyExtractor={(_, i) => {
        i.toString();
      }}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <BannerImgText
          srcImage={item}
          width={width}
          height={width * 1.16}
          resizeMode={"stretch"}
          id={index}
          onPress={onPress}
          titleSubCategoria={{ display: "none" }}
        />
      )}
    />
  );
};

export default ImagesCarouselProducts;
