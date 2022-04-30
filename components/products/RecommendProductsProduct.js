import React, { useEffect, useState } from "react";
import { StyleSheet, Dimensions, View, Text, LogBox } from "react-native";
import { useSelector } from "react-redux";
import { fetchJson } from "../../utils/fetchApi";

import FlatList2ColVertical from "../UI/FlatList2ColVertical";

const { width, height } = Dimensions.get("screen");

const headerComponentAux = () => <Text style={styles.titleRecommend}>Talvez te interese</Text>;

const RecommendProductsProduct = (props) => {
  const categorie = useSelector((state) => state.product.categorie);

  const { navigation, headerComponent, setScrollY } = props;

  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState([]);
  const [offset, setOffset] = useState(0);
  const [isListEnd, setIsListEnd] = useState(false);
  const [cat, setCat] = useState(undefined);

  useEffect(() => {
    LogBox.ignoreLogs(["VirtualizedLists should never be nested", "Encountered two children with the same key"]);
  }, []);

  const onPress = (e, item) => {
    navigation.push("ProductNavigator", {
      productId: item.id,
    });
  };

  useEffect(() => {
    if (!categorie) return;
    // if (cat != categorie) {
    setCat(categorie);
    getData();
    // }
  }, [categorie]);

  const getData = () => {
    if (!loading && !isListEnd) {
      setLoading(true);
      if (offset * 3 < 9) {
        fetchJson(`/api/search?fkCategorie=${categorie}&offset=${offset}`, "GET")
          .then((res) => {
            const { result } = res;

            if (result.length > 0) {
              let auxArray = dataSource.concat(result);

              setDataSource(auxArray);
            }

            setLoading(false);
            setOffset(offset + 1);
          })
          .catch((e) => {
            console.log(e);
            setLoading(false);
          });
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
        headerComponent={headerComponent == undefined ? headerComponentAux : headerComponent}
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
