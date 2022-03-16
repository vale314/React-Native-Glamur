import React from "react";
import {
  StyleSheet,
  FlatList,
  SafeAreaView,
  View,
  Dimensions,
} from "react-native";
import CarouselHorizontal from "../home/stores/CarouselHorizontal";
import BannerStore from "./BannerStore";

const { width, height } = Dimensions.get("screen");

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
    headerComponent,
    styleHeaderComponent,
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
            onPress={() => onPress(item)}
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
        ListHeaderComponent={headerComponent}
        ListHeaderComponentStyle={styleHeaderComponent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  rowProductRecommend: {
    flex: 1,
    flexDirection: "column",
  },
});

export default FlatList2ColVerticalStores;
