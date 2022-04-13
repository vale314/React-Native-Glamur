import React, { useEffect, useState, useRef } from "react";
import { StyleSheet, Dimensions, View, Text, LogBox } from "react-native";
import { concatUrlAtrr } from "../../utils/concatUrl";
import { fetchJson } from "../../utils/fetchApi";

import getUrl from "../../utils/url";

import FlatList2ColVertical from "../UI/FlatList2ColVertical";

const { width, height } = Dimensions.get("screen");

const dataResultProducts = [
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

const headerComponent = () => <Text style={styles.titleRecommend}></Text>;

const ResultProducts = (props) => {
  const { data, query, store, queryOrder, queryStyle, queryMaterial, navigation } = props;
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState([]);
  const [offset, setOffset] = useState(1);
  const [isListEnd, setIsListEnd] = useState(false);

  const flatListRef = useRef(null);

  // useEffect(() => {}, [flatListRef]);

  // useEffect(() => {
  //   console.log(flatListRef.current.flashScrollIndicators());
  // }, [flatListRef.current.flashScrollIndicators()]);

  useEffect(() => {
    setDataSource(data);
    if (data.length < 6) {
      setIsListEnd(true);
    }
    // console.log(flatListRef.current.flashScrollIndicators());
  }, []);

  useEffect(() => {
    setDataSource(data);

    setOffset(1);
    setIsListEnd(false);

    if (dataSource.length != 0) {
      flatListRef.current.scrollToIndex({
        index: 0,
      });
    }
  }, [queryOrder, queryStyle, queryMaterial]);

  const onPress = (e, item) => {
    navigation.navigate("ProductNavigator", {
      productId: item.id,
    });
  };

  const getUrlResult = () => {
    let url = `/api/search?offset=${offset}&store=${store}&query=${query}&queryOrder=${queryOrder}&queryStyle=${queryStyle}&queryMaterial=${queryMaterial}`;
    return url;
  };

  const getData = () => {
    let fewData = false;

    if (data.length < 6) {
      fewData = true;
    }

    if (!loading && !isListEnd && offset != 0 && !fewData) {
      // console.log("getData Offset:" + offset);
      setLoading(true);

      let url = getUrlResult();
      console.log(url);

      if (offset < 3) {
        setOffset(offset + 1);

        fetchJson(url, "GET")
          .then((res) => {
            const { result } = res;

            if (result.length > 0) {
              // let updateArr = concatUrlAtrr(result, "nameFile", "img");

              // setDataSource([...dataSource, ...updateArr]);
              setDataSource([...dataSource, ...result]);
            }
          })
          .catch((e) => {
            console.log(e);
          });

        setLoading(false);
      } else {
        setIsListEnd(true);
        setLoading(false);
      }
    }
  };

  return (
    <View style={styles.productsRecommend}>
      <FlatList2ColVertical
        flatListRef={flatListRef}
        headerComponent={headerComponent}
        data={dataSource}
        justifyContent={"space-around"}
        width={width * 0.47}
        height={height * 0.29}
        productRecommend={styles.productRecommend}
        resizeMode={"cover"}
        productRecommendPrice={styles.productRecommendPrice}
        productRecommendAux={styles.productRecommendAux}
        onPress={onPress}
        getData={getData}
        onEndReachedThreshold={0.2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  productRecommend: {
    width: width * 0.47,
    height: height * 0.33,
  },

  productRecommendPrice: {
    fontSize: width * 0.036,
  },

  productRecommendAux: {
    display: "none",
  },

  productsRecommend: {
    flex: 1,
  },

  titleRecommend: {
    height: height * 0.013,
    display: "flex",
  },
});

export default ResultProducts;
