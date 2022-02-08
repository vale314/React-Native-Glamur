import React from "react";
import { Image, StyleSheet, View } from "react-native";

var imageH, imageW;

const ImageBanner = (props) => {
  imageW = props.imageW;
  imageH = props.imageH;

  console.log(props);
  return (
    <Image
      key={props.source}
      source={{ uri: props.source }}
      style={{
        width: props.imageW,
        height: props.imageH,
        resizeMode: "cover",
      }}
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: imageW,
    height: imageH,
    resizeMode: "cover",
  },
});

export default ImageBanner;
