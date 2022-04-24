import React, { useState, useEffect } from "react";
import { View, Dimensions, Text, ScrollView, StyleSheet } from "react-native";
import { fetchJson } from "../../../utils/fetchApi";
import getUrl from "../../../utils/url";

import CarouselHorizontalBannerStore from "../../UI/CarouselHorizontalBannerStore";

const { width, height } = Dimensions.get("screen");

const CarouselHorizontal = (props) => {
  const { styleViewCarousel, navigation } = props;
  const [data, setData] = useState([]);

  const onPress = (item) => {
    navigation.navigate("ResultNavigator", {
      title: item.nameStore,
      store: 1,
      query: item.query,
    });
  };

  useEffect(() => {
    fetchJson(`/api/store/all?offset=0&isDeluxe=1`, "GET").then((res) => {
      const { result } = res;
      if (result.length > 0) {
        setData(result);
      }
    });
  }, []);

  return (
    <View style={[styles.viewCarousel, styleViewCarousel]}>
      <CarouselHorizontalBannerStore
        data={data}
        width={width * 0.28}
        height={height * 0.13}
        resizeMode={"cover"}
        onPress={onPress}
        sizeStar={11}
        colorStar={"white"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  viewCarousel: {
    paddingLeft: width * 0.02,
    paddingTop: height * 0.01,
    backgroundColor: "white",
  },
});

export default CarouselHorizontal;
