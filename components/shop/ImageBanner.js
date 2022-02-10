import React from "react";
import { Image, View } from "react-native";

const ImageBanner = (props) => {
  return (
    <View>
      <Image
        style={{
          width: props.width,
          height: props.height,
          resizeMode: props.resizeMode,
          ...props.style,
        }}
        {...props}
      />
    </View>
  );
};

export default ImageBanner;
