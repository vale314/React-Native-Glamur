import React, { useEffect, useState } from "react";
import { StyleSheet, Dimensions, View, Text, LogBox } from "react-native";
import { fetchJson } from "../../../../utils/fetchApi";
import FlatList2ColVertical from "../../../UI/FlatList2ColVertical";

const { width, height } = Dimensions.get("screen");

const dataRecommendProducts = [
  {
    id: 10,
    img: "https://i.imgur.com/yAdsj5q.png",
    price: "1,498.00",
  },
  {
    id: 20,
    img: "https://i.imgur.com/BiRttSD.png",
    price: "165",
  },
  {
    id: 30,
    img: "https://i.imgur.com/sbSDXJP.png",
    price: "390",
  },
  {
    id: 40,
    img: "https://i.imgur.com/oTKMLWO.png",
    price: "390",
  },
  {
    id: 50,
    img: "https://i.imgur.com/TSur9xm.png",
    price: "328",
  },
  {
    id: 60,
    img: "https://i.imgur.com/FCeIufY.png",
    price: "454",
  },
  {
    id: 70,
    img: "https://i.imgur.com/i4ookYe.png",
    price: "348",
  },
  {
    id: 80,
    img: "https://i.imgur.com/ZEthunu.png",
    price: "404",
  },
  {
    id: 90,
    img: "https://i.imgur.com/OGTswXR.png",
    price: "284",
  },
  {
    id: 100,
    img: "https://i.imgur.com/YoL2QCc.png",
    price: "292",
  },
];

const RecommendProducts = (props) => {
  const { navigation } = props;
  const { HeaderComponent } = props;
  const [dataRecommendProducts, setdataRecommendProducts] = useState([]);

  useEffect(() => {
    fetchJson("/api/search?pageCategorie=women", "GET")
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
    marginTop: 0,
    flex: 1,
    marginBottom: 0,
    backgroundColor: "#F0F0F0",
    paddingLeft: 0,
    paddingRight: 0,
    paddingBottom: 0,
  },
});

export default RecommendProducts;
