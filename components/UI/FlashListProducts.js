import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableHighlight,
  StyleSheet,
} from "react-native";
import ImageBanner from "./ImageBanner";

const FlashListProducts = ({
  productsFlash,
  viewTitleFlah,
  titleFlash,
  rowProductFlash,
  productFlashMore,
  productFlashTitleMore,
  productFlash,
  productFlashPrice,
  productFlashNoPrice,
  data,
  width,
  height,
  titleMain,
  subTitle,
  titleMore,
  resizeMode,
  currency,
  onPress,
  onPressMore,
}) => {
  return (
    <View style={[styles.productsFlash, productsFlash]}>
      <View style={[styles.viewTitleFlah, viewTitleFlah]}>
        <Text style={[styles.titleFlash, titleFlash]}>{titleMain}</Text>

        <Text style={[styles.titleFlash, titleFlash]}>{subTitle}</Text>
      </View>

      <View style={[styles.rowProductFlash, rowProductFlash]}>
        <FlatList
          data={data}
          keyExtractor={(_, i) => {
            _.id.toString();
          }}
          horizontal
          showsHorizontalScrollIndicator={false}
          ListFooterComponent={() => (
            <TouchableHighlight
              onPress={(e) => onPressMore(e)}
              style={[styles.productFlashMore, productFlashMore]}
              underlayColor="#fff"
            >
              <Text
                style={[styles.productFlashTitleMore, productFlashTitleMore]}
              >
                {titleMore}
              </Text>
            </TouchableHighlight>
          )}
          renderItem={({ item }) => (
            <TouchableHighlight
              onPress={(e) => onPress(e, item.id)}
              style={[styles.productFlash, productFlash]}
              underlayColor="#fff"
            >
              <View>
                <ImageBanner
                  source={{ uri: item.img }}
                  width={width}
                  height={height}
                  resizeMode={resizeMode}
                />
                <Text style={[styles.productFlashPrice, productFlashPrice]}>
                  {currency}&nbsp;{item.price}
                </Text>
                <Text style={[styles.productFlashNoPrice, productFlashNoPrice]}>
                  {currency}&nbsp;{item.priceOld}
                </Text>
              </View>
            </TouchableHighlight>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productsFlash: {
    flex: 1,
    marginBottom: 25,
    paddingLeft: 10,
    paddingBottom: 15,
  },

  viewTitleFlah: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",

    flex: 1,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 17,
    paddingBottom: 10,
  },

  titleFlash: {
    textAlign: "left",
    marginBottom: 5,
    fontWeight: "bold",
  },

  rowProductFlash: {
    flex: 1,
    flexDirection: "row",
  },

  productFlashMore: {
    backgroundColor: "#fdfcfc",
    marginLeft: 10,
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    marginRight: 10,
  },

  productFlashTitleMore: {
    textAlign: "center",
    fontWeight: "bold",
    color: "black",
    opacity: 0.8,
  },

  productFlash: {
    backgroundColor: "white",
    marginLeft: 10,
  },

  productFlashPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
    color: "#f26c11",
  },

  productFlashNoPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "400",
    color: "black",
    opacity: 0.5,
    textDecorationLine: "line-through",
  },
});

export default FlashListProducts;
