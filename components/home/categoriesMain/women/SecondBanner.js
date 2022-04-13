import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet } from "react-native";
import { concatItemUrl } from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";

import BannerImgText from "../../../UI/BannerImgText";

const { width } = Dimensions.get("screen");

const initialState = {
  title: "",
  srcImage: "",
};

const SecondBanner = (props) => {
  const { navigation } = props;
  const [banner, setBanner] = useState(initialState);

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=women&componentBanner=banner-2", "GET")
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

  const onPress = (e) => {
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
      onPress={onPress}
    />
  );
};

const styles = StyleSheet.create({
  bannerOffers: {
    marginTop: 5,
    paddingBottom: 15,
  },
});

export default SecondBanner;
