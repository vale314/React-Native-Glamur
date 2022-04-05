import React, { useState } from "react";
import { FlatList, Dimensions, View, StyleSheet, Text } from "react-native";
import BannerImgText from "../UI/BannerImgText";

const { width, height } = Dimensions.get("screen");

const ImagesCarouselProducts = (props) => {
  const imgArray = props.imgArray;
  const [imgIndex, setImgIndex] = useState(0);

  const onPress = (e, _, id) => {
    props.navigation.navigate("ProductImagesFullNavigator", {
      imgId: id,
      imgArray: imgArray,
    });
  };

  const sentIndex = (event) => {
    if (event.nativeEvent == undefined) return;
    let contentOffset = event.nativeEvent.contentOffset;
    let index = Math.floor((contentOffset.x / width) * 1.2);

    if (index != imgIndex) setImgIndex(index);
    setImgIndex(index);
  };

  return (
    <View style={styles.viewMain}>
      <FlatList
        data={props.imgArray}
        keyExtractor={(_, i) => {
          i.toString();
        }}
        horizontal
        pagingEnabled
        onScroll={(e) => sentIndex(e)}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <BannerImgText
            srcImage={item}
            width={width}
            // height={width * 1.33}
            height={height * 0.63}
            resizeMode={"stretch"}
            id={index}
            onPress={onPress}
            titleSubCategoria={{ display: "none" }}
          />
        )}
      />
      <View style={styles.viewText}>
        <Text style={styles.text}>
          {" "}
          {imgIndex + 1}/{imgArray.length}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewText: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "center",
    // top: -height * 0.6299,
    top: -height * 0.05,
    // position: "absolute",
    zIndex: 999,
    // backgroundColor: "green",
    marginBottom: -height * 0.027,
  },

  text: {
    color: "white",
    backgroundColor: "grey",
    padding: 7,
    paddingBottom: 2,
    paddingTop: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "grey",
    overflow: "hidden",
    opacity: 0.7,
    fontSize: width * 0.03,
  },

  viewMain: {
    // backgroundColor: "blue",
    flex: 0,
    // height: 80,
    flexDirection: "column",
  },
});

export default ImagesCarouselProducts;
