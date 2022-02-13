import React from "react";
import { View, TouchableHighlight, Text } from "react-native";

import ImageBanner from "./ImageBanner";

const BannerImgText = ({
  width,
  height,
  srcImage,
  text,
  bannerOffers,
  titleSubCategoria,
  resizeMode,
  onPress,
}) => {
  return (
    <TouchableHighlight
      style={bannerOffers}
      onPress={onPress}
      underlayColor="#fff"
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
