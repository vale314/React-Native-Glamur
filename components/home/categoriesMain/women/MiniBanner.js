import React from "react";
import { StyleSheet, Dimensions } from "react-native";

import BannerImgText from "../../../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const banner = {
  text: "",
  srcImage: "https://i.imgur.com/KRGGpyK.png",
};

const FirstBanner = (props) => {
  const onPress = (e) => {
    // console.log(props);
  };

  return (
    <BannerImgText
      srcImage={banner.srcImage}
      width={width * 1}
      height={width * 0.2}
      resizeMode={"cover"}
      text={banner.text == "" ? undefined : banner.text}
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
