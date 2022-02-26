import React from "react";
import { StyleSheet, Dimensions } from "react-native";

import BannerImgText from "../UI/BannerImgText";

const { width, height } = Dimensions.get("screen");

const Banner = (props) => {
  const { srcImage, codeBanner } = props;

  const onPress = (e) => {
    // console.log(e);
    console.log(codeBanner);
  };

  return (
    <BannerImgText
      width={width * 0.97}
      height={height * 0.18}
      resizeMode={"cover"}
      srcImage={srcImage}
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
    alignItems: "center",
  },

  titleSubCategoria: {
    display: "none",
    marginBottom: 0,
  },
});

export default Banner;
