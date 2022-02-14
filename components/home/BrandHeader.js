import React from "react";
import { View, Dimensions, StyleSheet } from "react-native";
import ImageBanner from "../UI/ImageBanner";

const { width, height } = Dimensions.get("screen");

const BrandHeader = () => {
  const onPress = (e, id) => {
    console.log(id);
  };

  return (
    <View style={styles.brandsHeader}>
      <ImageBanner
        source={{ uri: "https://i.imgur.com/t2FsTKx.png" }}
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
