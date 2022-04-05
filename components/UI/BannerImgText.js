import React, { useState, useEffect } from "react";
import {
  View,
  TouchableHighlight,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";

import ImageBanner from "./ImageBanner";

const { width } = Dimensions.get("screen");

const BannerImgText = (props) => {
  const {
    width,
    height,
    srcImage,
    text,
    bannerOffers,
    titleSubCategoria,
    resizeMode,
    onPress,
    id,
    underlayColor,
    item,
  } = props;

  const [hiddenTitle, setHiddenTitle] = useState(false);

  useEffect(() => {
    let hidden = false;
    hidden = text == undefined ? true : false;
    setHiddenTitle(hidden);
  }, []);

  return (
    <TouchableHighlight
      style={[bannerOffers, styles.bannerOffers]}
      onPress={(e) => onPress(e, item, id)}
      underlayColor={underlayColor ? underlayColor : "#fff"}
    >
      <View>
        <Text
          style={[
            titleSubCategoria,
            styles.titleSubCategoria,
            hiddenTitle ? { display: "none" } : { display: "flex" },
          ]}
        >
          {text}
        </Text>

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

const styles = StyleSheet.create({
  titleSubCategoria: {
    textAlign: "center",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },
});

export default BannerImgText;
