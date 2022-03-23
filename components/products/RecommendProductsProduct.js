import React, { useEffect, useState } from "react";
import { StyleSheet, Dimensions, View, Text, LogBox } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import FlatList2ColVertical from "../UI/FlatList2ColVertical";

const { width, height } = Dimensions.get("screen");

const dataRecommendProductsProduct = [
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

const headerComponentAux = () => (
  <Text style={styles.titleRecommend}>Talvez te interese</Text>
);

const RecommendProductsProduct = (props) => {
  const { tags, navigation, headerComponent, setScrollY } = props;

  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState([]);
  const [offset, setOffset] = useState(1);
  const [isListEnd, setIsListEnd] = useState(false);

  useEffect(() => {
    LogBox.ignoreLogs([
      "VirtualizedLists should never be nested",
      "Encountered two children with the same key",
    ]);

    setDataSource(dataRecommendProductsProduct);
  }, []);

  const onPress = (e, item) => {
    navigation.push("ProductNavigator", {
      productId: item.id,
    });
  };

  const getData = () => {
    console.log("getData Recomend");
    if (!loading && !isListEnd) {
      setLoading(true);
      // Service to get the data from the server to render https://aboutreact.com/infinite-list-view/

      console.log(
        "https://aboutreact.herokuapp.com/getpost.php?offset=" + offset
      );

      if (offset * 3 < 9) {
        setOffset(offset + 1);

        setDataSource([...dataSource, ...dataRecommendProductsProduct]);
        setLoading(false);
      } else {
        setIsListEnd(true);
        setLoading(false);
      }
    }
  };

  const onScroll = (e) => {
    if (setScrollY) setScrollY(e.nativeEvent.contentOffset.y);
  };

  return (
    <View style={styles.productsRecommend}>
      <FlatList2ColVertical
        headerComponent={
          headerComponent == undefined ? headerComponentAux : headerComponent
        }
        data={dataSource}
        onScroll={onScroll}
        justifyContent={"space-around"}
        width={width * 0.45}
        height={height * 0.24}
        sizeStar={12}
        colorStar={"white"}
        productRecommend={styles.productRecommend}
        resizeMode={"cover"}
        productRecommendPrice={styles.productRecommendPrice}
        productRecommendAux={styles.productRecommendAux}
        subTitle={"Descuento 60%"}
        onPress={onPress}
        getData={getData}
        onEndReachedThreshold={0.5}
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
    // marginBottom: 25,
    // backgroundColor: "white",
    // paddingBottom: 15,
  },

  titleRecommend: {
    textAlign: "left",
    fontSize: width * 0.033,
    fontWeight: "bold",
    paddingTop: 15,
    paddingBottom: 15,
    textTransform: "capitalize",
  },
});

export default RecommendProductsProduct;
