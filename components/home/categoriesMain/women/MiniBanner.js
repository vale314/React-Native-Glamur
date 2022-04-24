import React, { useEffect, useState } from "react";
import { StyleSheet, Dimensions, View } from "react-native";

import BannerImgText from "../../../UI/BannerImgText";
import { concatItemUrl } from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";

const { width } = Dimensions.get("screen");

const initialState = {
  title: "",
  srcImage: "",
};

const FirstBanner = (props) => {
  const { navigation } = props;
  const [banner, setBanner] = useState(initialState);

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=women&componentBanner=banner-1", "GET")
      .then((res) => {
        console.log(res);
        if (res.result.length > 0) {
          let updateArr = concatItemUrl(res.result[0]);

          setBanner(updateArr);
          console.log(updateArr);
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

  return banner.srcImage == "" ? (
    <View></View>
  ) : (
    <BannerImgText
      srcImage={banner.srcImage}
      width={width * 1}
      height={banner.srcImage == "" ? 0 : width * 0.2}
      resizeMode={"cover"}
      text={banner.title == "" ? undefined : banner.title}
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
