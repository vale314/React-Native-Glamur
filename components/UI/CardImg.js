import React from "react";
import { TouchableHighlight, StyleSheet, View } from "react-native";
import ImageBanner from "../UI/ImageBanner";

const CardImg = (props) => {
  const { touchable, onPress, srcImage, resizeMode, id, width, height } = props;

  return (
    <TouchableHighlight
      style={[styles.touchable, touchable]}
      onPress={(e) => onPress(e, id)}
    >
      <View>
        <ImageBanner
          source={{ uri: srcImage }}
          width={width}
          height={height}
          resizeMode={resizeMode}
        />
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  touchable: {},
});

export default CardImg;
