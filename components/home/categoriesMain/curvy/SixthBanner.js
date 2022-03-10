import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet } from "react-native";

import BannerImgText from "../../../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const banner = {
  text: "#Nuevos Productos",
  srcImage: "https://i.imgur.com/8Ww2tGM.png",
};

const SixthBanner = (props) => {
  const touchHandle = (e) => {
    // console.log(e);
  };

  return (
    <BannerImgText
      width={width * 1}
      height={width * 0.4}
      resizeMode={"cover"}
      srcImage={banner.srcImage}
      text={banner.text == "" ? undefined : banner.text}
      bannerOffers={styles.bannerOffers}
      onPress={touchHandle}
    />
  );
};

const styles = StyleSheet.create({
  bannerOffers: {
    marginTop: 2,
    marginBottom: 25,
  },
});

export default SixthBanner;
