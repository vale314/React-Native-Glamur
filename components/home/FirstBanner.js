import React from "react";
import { StyleSheet, Dimensions } from "react-native";

import BannerImgText from "../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const FirstBanner = (props) => {
  const { navigation } = props;

  const onPress = (e) => {
    // console.log(props);
    navigation.navigate("ProductNavigator");
  };

  return (
    <BannerImgText
      srcImage={"https://i.imgur.com/KRGGpyK.png"}
      width={width * 1}
      height={width * 0.2}
      resizeMode={"cover"}
      text={""}
      bannerOffers={styles.bannerOffers}
      titleSubCategoria={styles.titleSubCategoria}
      onPress={onPress}
    />
  );
};

const styles = StyleSheet.create({
  bannerOffers: {
    marginTop: 5,
    paddingBottom: 15,
  },

  titleSubCategoria: {
    display: "none",
    marginBottom: 0,
  },
});

export default FirstBanner;
