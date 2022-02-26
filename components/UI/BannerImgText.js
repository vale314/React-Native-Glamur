import React from "react";
import { View, TouchableHighlight, Text } from "react-native";

import ImageBanner from "./ImageBanner";

const BannerImgText = (props) => {
  const {
    width,
    height,
    srcImage,
    text,
    bannerOffers,
    style,
    titleSubCategoria,
    resizeMode,
    onPress,
    id,
    underlayColor,
  } = props;
  return (
    <TouchableHighlight
      style={[bannerOffers, style]}
      onPress={(e) => onPress(e, id)}
      underlayColor={underlayColor ? underlayColor : "#fff"}
    >
      <View>
        <Text style={titleSubCategoria}>{text}</Text>

        <ImageBanner
          srcImage={srcImage}
          width={width}
          height={height}
          resizeMode={resizeMode}
        />
      </View>
    </TouchableHighlight>
  );
};

export default BannerImgText;
