import React from "react";
import { Image, View } from "react-native";

const ImageBanner = (props) => {
  return (
    <View>
      <Image
        source={{ uri: props.srcImage }}
        style={{
          width: props.width,
          height: props.height,
          resizeMode: props.resizeMode,
          ...props.styleImage,
        }}
        {...props}
      />
    </View>
  );
};

export default ImageBanner;
