import React from "react";
import { StyleSheet, Dimensions } from "react-native";

import BannerImgText from "../../../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const banner = {
  srcImage: "https://i.imgur.com/gQSnsjS.png",
  text: "#OTOÑO",
};

const ThirdBanner = (props) => {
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
      titleSubCategoria={styles.titleSubCategoria}
      onPress={touchHandle}
    />
  );
};

const styles = StyleSheet.create({
  bannerOffers: {
    paddingBottom: 15,
    paddingTop: 20,
  },

  titleSubCategoria: {
    textAlign: "center",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },
});

export default ThirdBanner;
