import React, { useState, useEffect } from "react";
import { Dimensions } from "react-native";
import concarUrl from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";
import TwoCards from "../../../UI/TwoCards";

const { width, height } = Dimensions.get("screen");

const initialState = [
  {
    srcImage: "",
    title: "",
  },
  {
    srcImage: "",
    title: "",
  },
];

const TwoCardsHome = (props) => {
  const { navigation } = props;
  const [banners, setBanners] = useState(initialState);

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=women&componentBanner=banner-twocards", "GET")
      .then((res) => {
        if (res.result.length > 1) {
          let updateArr = concarUrl(res.result);

          setBanners(updateArr);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPress = (e, id) => {
    if (banners[id].type == "list") {
      navigation.navigate("ResultNavigator", {
        title: banners[id].title,
        store: banners[id].store,
        query: `${banners[id].query}`,
      });
    }
    if (banners[id].type == "product") {
      navigation.navigate("ProductNavigator", {
        productId: banners[id].query,
      });
    }
  };

  return (
    <TwoCards
      onPress={onPress}
      cards={banners}
      width={width * 0.49}
      height={banners[0].srcImage == "" ? 0 : height * 0.18}
    />
  );
};

export default TwoCardsHome;
