import React from "react";
import { Image } from "react-native";

const ImageBanner = (props) => {
  return (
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
  );
};

export default ImageBanner;
