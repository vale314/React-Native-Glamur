import React from "react";
import { View, Dimensions, StyleSheet } from "react-native";
import ImageBanner from "../../../UI/ImageBanner";

const { width, height } = Dimensions.get("screen");

const srcImage = "https://i.imgur.com/t2FsTKx.png";

const BrandHeader = (props) => {
  const onPress = (e, id) => {
    console.log(id);
  };

  return (
    <View style={styles.brandsHeader}>
      <ImageBanner
        srcImage={srcImage}
        width={width * 1}
        height={height * 0.1}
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
