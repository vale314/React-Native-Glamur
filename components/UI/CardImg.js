import React from "react";
import { TouchableHighlight, Dimensions, StyleSheet } from "react-native";
import ImageBanner from "../UI/ImageBanner";

const CardImg = (props) => {
  const { touchable, onPress, srcImage, resizeMode, id, width, height } = props;

  return (
    <TouchableHighlight
      style={[styles.touchable, touchable]}
      onPress={(e) => onPress(e, id)}
      underlayColor="#fff"
    >
      <ImageBanner
        source={{ uri: srcImage }}
        width={width}
        height={height}
        resizeMode={resizeMode}
      />
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  touchable: {},
});

export default CardImg;
