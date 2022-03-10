import React from "react";
import { StyleSheet, FlatList, SafeAreaView, View } from "react-native";
import BannerStore from "./BannerStore";

const FlatList2ColVerticalStores = (props) => {
  const {
    data,
    width,
    height,
    resizeMode,
    getData,
    onEndReachedThreshold,
    onPress,
    sizeStar,
    colorStar,
  } = props;

  return (
    <SafeAreaView style={styles.rowProductRecommend}>
      <FlatList
        data={data}
        keyExtractor={(_, i) => {
          _.id.toString();
        }}
        numColumns={2}
        horizontal={false}
        columnWrapperStyle={{ justifyContent: "space-around" }}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        onEndReached={getData}
        onEndReachedThreshold={onEndReachedThreshold}
        renderItem={({ item }) => (
          <BannerStore
            width={width}
            height={height}
            srcImage={item.srcImage}
            text={item.nameStore}
            resizeMode={resizeMode}
            onPress={onPress}
            lowPrice={item.lowPrice}
            highPrice={item.highPrice}
            currencySimbol={item.currencySimbol}
            id={item.id}
            isDeluxe={item.isDeluxe}
            numberStar={item.numberStar}
            sizeStar={sizeStar}
            colorStar={colorStar}
          />
        )}
        ItemSeparatorComponent={() => (
          <View
            style={{
              flex: 0,
              height: 0,
              height: height * 0.08,
            }}
          />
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

export default FlatList2ColVerticalStores;
