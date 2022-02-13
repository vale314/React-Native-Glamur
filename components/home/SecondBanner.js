import React from "react";
import { StyleSheet, Dimensions } from "react-native";

import BannerImgText from "../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const SecondBanner = () => {
  const touchHandle = (e) => {
    // console.log(e);
  };

  return (
    <BannerImgText
      width={width * 1}
      height={width * 0.4}
      resizeMode={"cover"}
      srcImage={"https://i.imgur.com/8Ww2tGM.png"}
      text={"Oferta Del Día"}
      bannerOffers={styles.bannerOffers}
      titleSubCategoria={styles.titleSubCategoria}
      onPress={touchHandle}
    />
  );
};

const styles = StyleSheet.create({
  bannerOffers: {
    marginTop: 5,
    paddingBottom: 15,
  },

  titleSubCategoria: {
    textAlign: "center",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },
});

export default SecondBanner;
