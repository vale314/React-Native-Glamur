import React from "react";
import { FlatList, View, StyleSheet } from "react-native";
import BannerImgText from "../UI/BannerImgText";

const FlatListBannersHorizontal = (props) => {
  const {
    data,
    titleSubCategoria,
    bannerOffers,
    resizeMode,
    onPressBanner,
    width,
    height,
  } = props;

  console.log(data)
  return (
    <FlatList
      data={data}
      keyExtractor={(_, i) => {
        _.id.toString();
      }}
      pagingEnabled
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={styles.campaingView}>
          <BannerImgText
            srcImage={item.srcImage}
            width={width}
            height={height}
            resizeMode={resizeMode}
            text={""}
            item={item}
            bannerOffers={[styles.bannerOffers, bannerOffers]}
            titleSubCategoria={[styles.titleSubCategoria, titleSubCategoria]}
            onPress={onPressBanner}
          />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  campaingView: {
    flex: 1,
    paddingLeft: 0,
  },

  bannerOffers: {
    marginTop: 0,
    paddingBottom: 5,
  },
});

export default FlatListBannersHorizontal;
