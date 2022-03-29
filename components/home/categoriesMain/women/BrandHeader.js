import React, { useState, useEffect } from "react";
import { View, Dimensions, StyleSheet } from "react-native";
import { concatItemUrl } from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";
import ImageBanner from "../../../UI/ImageBanner";

const { width, height } = Dimensions.get("screen");

const initialState = {
  srcImage: "",
};

const BrandHeader = (props) => {
  const [banner, setBanner] = useState(initialState);

  useEffect(() => {
    fetchJson(
      "/api/banner?pageBanner=women&componentBanner=banner-brandheader",
      "GET"
    )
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

  return (
    <View style={styles.brandsHeader}>
      <ImageBanner
        srcImage={banner.srcImage}
        width={width * 1}
        height={banner.srcImage == "" ? 0 : width * 0.18}
        resizeMode={"cover"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  brandsHeader: {
    marginBottom: 10,
    marginTop: 10,
  },
});

export default BrandHeader;
