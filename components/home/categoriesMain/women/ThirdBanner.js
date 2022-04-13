import React, { useState, useEffect } from "react";
import { StyleSheet, Dimensions } from "react-native";
import { concatItemUrl } from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";

import BannerImgText from "../../../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const initialState = {
  srcImage: "https://i.imgur.com/gQSnsjS.png",
  text: "#OTOÑO",
};

const ThirdBanner = (props) => {
  const { navigation } = props;
  const [banner, setBanner] = useState(initialState);

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=women&componentBanner=banner-3", "GET")
      .then((res) => {
        if (res.result.length > 0) {
          let updateArr = concatItemUrl(res.result[0]);

          setBanner(updateArr);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPress = (_) => {
    if (banner.type == "list") {
      navigation.navigate("ResultNavigator", {
        title: banner.title,
        store: banner.store,
        query: `${banner.query}`,
      });
    }
    if (banner.type == "product") {
      navigation.navigate("ProductNavigator", {
        productId: banner.query,
      });
    }
  };

  if (Object.keys(banner).length === 0) return <View></View>;

  return (
    <BannerImgText
      width={width * 1}
      height={banner.srcImage == "" ? 0 : width * 0.4}
      resizeMode={"cover"}
      srcImage={banner.srcImage}
      text={banner.title == "" ? undefined : banner.title}
      bannerOffers={styles.bannerOffers}
      titleSubCategoria={styles.titleSubCategoria}
      onPress={onPress}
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
