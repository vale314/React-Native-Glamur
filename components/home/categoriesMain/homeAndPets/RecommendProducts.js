import React, { useEffect, useState } from "react";
import { StyleSheet, Dimensions, View, Text, LogBox } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import FlatList2ColVertical from "../../../UI/FlatList2ColVertical";
import { fetchJson } from "../../../../utils/fetchApi";

const { width, height } = Dimensions.get("screen");

const RecommendProducts = (props) => {
  const { HeaderComponent } = props;

  const { navigation } = props;
  const [dataRecommendProducts, setdataRecommendProducts] = useState([]);

  useEffect(() => {
    fetchJson("/api/search?pageCategorie=home", "GET")
      .then((res) => {
        const { result } = res;
        if (result.length > 0) {
          setdataRecommendProducts(result);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  useEffect(() => {
    LogBox.ignoreLogs(["VirtualizedLists should never be nested", "Encountered two children with the same key"]);
  }, []);

  const onPress = (e, item) => {
    navigation.navigate("ProductNavigator", {
      productId: item.id,
    });
  };

  return (
    <View style={styles.productsRecommend}>
      <FlatList2ColVertical
        headerComponent={HeaderComponent}
        data={dataRecommendProducts}
        justifyContent={"space-around"}
        width={width * 0.45}
        height={height * 0.24}
        productRecommend={styles.productRecommend}
        resizeMode={"cover"}
        productRecommendPrice={styles.productRecommendPrice}
        productRecommendAux={styles.productRecommendAux}
        subTitle={"Descuento 60%"}
        onPress={onPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  productRecommend: {
    width: width * 0.45,
    height: height * 0.28,
  },

  productRecommendPrice: {
    fontSize: width * 0.036,
  },

  productRecommendAux: {
    fontSize: width * 0.03,
    display: "none",
  },

  productsRecommend: {
    flex: 1,
    backgroundColor: "#F0F0F0",
  },
});

export default RecommendProducts;
