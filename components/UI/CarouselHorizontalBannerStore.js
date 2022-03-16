import React from "react";
import { View, Dimensions, FlatList, StyleSheet } from "react-native";
import BannerStore from "./BannerStore";

const { width, height } = Dimensions.get("screen");

const CarouselHorizontalBannerStore = (props) => {
  const { data, resizeMode, sizeStar, colorStar, onPress } = props;

  return (
    <View style={styles.view}>
      <FlatList
        data={data}
        keyExtractor={(_, i) => {
          _.id.toString();
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <BannerStore
            width={width * 0.33}
            height={height * 0.13}
            srcImage={item.srcImage}
            text={item.nameStore}
            resizeMode={resizeMode}
            onPress={() => onPress(item)}
            lowPrice={item.lowPrice}
            highPrice={item.highPrice}
            currencySimbol={item.currencySimbol}
            id={item.id}
            isDeluxe={item.isDeluxe}
            numberStar={item.numberStar}
            sizeStar={sizeStar}
            colorStar={colorStar}
            styleViewMain={styles.viewHeader}
          />
        )}
        ItemSeparatorComponent={() => (
          <View
            style={{
              flex: 0,
              height: 0,
              width: width * 0.05,
            }}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flex: 0,
  },

  viewHeader: {
    paddingBottom: height * 0.03,
  },
});

export default CarouselHorizontalBannerStore;
