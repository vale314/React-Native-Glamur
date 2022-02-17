import React from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Text,
  TouchableHighlight,
  SafeAreaView
} from "react-native";

import ImageBanner from "../UI/ImageBanner";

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
        columnWrapperStyle={{ justifyContent: justifyContent }}
        renderItem={({ item }) => (
          <TouchableHighlight
            onPress={(e) => onPress(e, item.id)}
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
