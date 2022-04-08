import React, { useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Text,
  TouchableHighlight,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from "react-native";

const { width, height } = Dimensions.get("screen");

import ImageBanner from "./ImageBanner";

const FlatList2ColVertical = (props) => {
  const {
    data,
    justifyContent,
    width,
    height,
    resizeMode,
    productRecommendPrice,
    productRecommendAux,
    productRecommend,
    subTitle,
    onPress,
    getData,
    onEndReachedThreshold,
    headerComponent,
    flatListRef,
    setScrollY,
    onScroll,
  } = props;

  return (
    <SafeAreaView style={styles.rowProductRecommend}>
      <FlatList
        ref={flatListRef}
        onScroll={onScroll}
        data={data}
        keyExtractor={(_, i) => {
          _.id.toString();
        }}
        numColumns={2}
        horizontal={false}
        columnWrapperStyle={{ justifyContent: justifyContent }}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        onEndReached={getData}
        onEndReachedThreshold={onEndReachedThreshold}
        ListHeaderComponent={headerComponent}
        renderItem={({ item }) => (
          <TouchableHighlight
            onPress={(e) => onPress(e, item)}
            style={[styles.productRecommend, productRecommend]}
            underlayColor="#fff"
          >
            <View>
              <ImageBanner
                source={{ uri: item.img }}
                width={width}
                height={height}
                resizeMode={resizeMode}
              />
              <Text
                style={[styles.productRecommendPrice, productRecommendPrice]}
              >
                $MXN {item.price}
              </Text>

              <Text style={[styles.productRecommendAux, productRecommendAux]}>
                {subTitle}
              </Text>
            </View>
          </TouchableHighlight>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  rowProductRecommend: {
    flex: 1,
    flexDirection: "column",
    // height: height
  },

  productRecommend: {
    backgroundColor: "white",
    marginBottom: 10,
    borderRadius: 10,
  },

  productRecommendPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
    color: "#000000",
  },

  productRecommendAux: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "600",
    color: "#000000",
  },
});

export default FlatList2ColVertical;
