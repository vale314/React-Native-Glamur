import React from "react";
import { FlatList } from "react-native";
import BannerImgText from "../UI/BannerImgText";

const ImagesCaruselMain = (props) => {
  const { data, onPress, width, height } = props;

  return (
    <FlatList
      data={data}
      keyExtractor={(_, i) => {
        i.toString();
      }}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <BannerImgText
          srcImage={item.srcImage}
          width={width}
          height={height}
          resizeMode={"stretch"}
          id={item.id}
          onPress={(e) => onPress(e, item)}
        />
      )}
    />
  );
};

export default ImagesCaruselMain;
