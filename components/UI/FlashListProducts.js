import React from "react";
import { View, Text, FlatList } from "react-native";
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
}) => {
  return (
    <View style={productsFlash}>
      <View style={viewTitleFlah}>
        <Text style={titleFlash}>{titleMain}</Text>

        <Text style={titleFlash}>{subTitle}</Text>
      </View>

      <View style={rowProductFlash}>
        <FlatList
          data={data}
          keyExtractor={(_, i) => {
            _.id.toString();
          }}
          horizontal
          showsHorizontalScrollIndicator={false}
          ListFooterComponent={() => (
            <View style={[productFlashMore]}>
              <Text style={productFlashTitleMore}>{titleMore}</Text>
            </View>
          )}
          renderItem={({ item }) => (
            <View style={productFlash}>
              <ImageBanner
                source={{ uri: item.img }}
                width={width}
                height={height}
                resizeMode={resizeMode}
              />
              <Text style={productFlashPrice}>
                {currency}&nbsp;{item.price}
              </Text>
              <Text style={productFlashNoPrice}>
                {currency}&nbsp;{item.priceOld}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default FlashListProducts;
