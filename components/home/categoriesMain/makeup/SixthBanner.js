import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { concatItemUrl } from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";

import BannerImgText from "../../../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const banner = {
  text: "#Nuevos Productos",
  srcImage: "https://i.imgur.com/8Ww2tGM.png",
};

const SixthBanner = (props) => {
  const { navigation } = props;
  const [banner, setBanner] = useState({});

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=make-up&componentBanner=banner-6", "GET")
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

  const touchHandle = (e) => {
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
