import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { HeaderButtons, Item } from "react-navigation-header-buttons";

import HeaderButton from "../../components/UI/HeaderButton";
import Dividers from "../../components/UI/Dividers";
import Order from "../../components/result/Order";
import Style from "../../components/result/Style";
import Material from "../../components/result/Material";
import ResultProducts from "../../components/result/ResultProducts";
import usePrevious from "../../utils/functions";
import Loading from "../../components/utils/Loading";
import { fetchJson } from "../../utils/fetchApi";
import { concatUrlAtrr } from "../../utils/concatUrl";
import NotResult from "../../components/result/NotResult";

const dataResultProductsStatic = [
  {
    id: 10,
    img: "https://i.imgur.com/yAdsj5q.png",
    price: "1,498.00",
    idStore: 1,
  },
  {
    id: 20,
    img: "https://i.imgur.com/BiRttSD.png",
    price: "165",
    idStore: 2,
  },
  {
    id: 30,
    img: "https://i.imgur.com/sbSDXJP.png",
    price: "390",
    idStore: 3,
  },
  {
    id: 40,
    img: "https://i.imgur.com/oTKMLWO.png",
    price: "390",
    idStore: 4,
  },
  {
    id: 50,
    img: "https://i.imgur.com/TSur9xm.png",
    price: "328",
    idStore: 5,
  },
  {
    id: 60,
    img: "https://i.imgur.com/FCeIufY.png",
    price: "454",
    idStore: 6,
  },
  {
    id: 70,
    img: "https://i.imgur.com/i4ookYe.png",
    price: "348",
    idStore: 1,
  },
  {
    id: 80,
    img: "https://i.imgur.com/ZEthunu.png",
    price: "404",
    idStore: 1,
  },
  {
    id: 90,
    img: "https://i.imgur.com/OGTswXR.png",
    price: "284",
    idStore: 3,
  },
  {
    id: 100,
    img: "https://i.imgur.com/YoL2QCc.png",
    price: "292",
    idStore: 2,
  },
];

const { width, height } = Dimensions.get("screen");

const Result = (props) => {
  const { params } = props.route;
  // Style
  const [optionOpen, setOptionOpen] = useState(0);
  const [queryOrder, setQueryOrder] = useState("recom");
  const [queryStyle, setQueryStyle] = useState("all");
  const [queryMaterial, setQueryMaterial] = useState("all");
  const [query, setQuery] = useState("");
  const [store, setStore] = useState(undefined);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const prevOrder = usePrevious(queryOrder);
  const prevStyle = usePrevious(queryStyle);
  const prevMaterial = usePrevious(queryMaterial);
  const prevQuery = usePrevious(query);
  const prevStore = usePrevious(store);

  const getUrlResult = () => {
    let url = `/api/search?offset=0&store=${store}&query=${query}&queryOrder=${queryOrder.toLowerCase()}&queryStyle=${queryStyle.toLowerCase()}&queryMaterial=${queryMaterial.toLowerCase()}`;

    return url;
  };

  useEffect(() => {
    if (
      prevOrder != undefined &&
      (prevOrder != queryOrder ||
        prevStyle != queryStyle ||
        prevMaterial != queryMaterial)
    ) {
      setData([]);
      getData();
      setOptionOpen(0);
    } else return;
  }, [queryOrder, queryStyle, queryMaterial]);

  useEffect(() => {
    props.navigation.setOptions({
      title: params.title ? params.title : "Glamur",
    });
  }, [params.title, props.navigation]);

  //Fetch Initial Data
  useEffect(() => {
    if (params != undefined) {
      if (params.hasOwnProperty("store")) {
        setStore(params.store);
      }
      if (params.hasOwnProperty("query")) {
        setQuery(params.query);
      }

      getData();
    }
    return null;
  }, []);

  useEffect(() => {
    if (prevStore != store && prevQuery != query) getData();
  }, [store, query]);

  const getData = () => {
    let url = getUrlResult();

    if (store == undefined || query == "") return;

    console.log(url);
    setLoading(true);

    fetchJson(url, "GET")
      .then((res) => {
        const { result } = res;

        if (result.length > 0) {
          let updateArr = concatUrlAtrr(result, "nameFile", "img");
          setData(updateArr);
        } else {
          setData([]);
        }
      })
      .catch((e) => {
        console.log(e);
      });
    setLoading(false);
    // setData(dataResultProductsStatic);
  };

  //Style
  const onPress = (itemN) => {
    if (optionOpen != itemN) setOptionOpen(itemN);
    else setOptionOpen(0);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <View style={styles.viewMain}>
        <View style={styles.viewRowFirst}>
          <View style={styles.viewRowOption}>
            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(1)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Ordenar{" "}
                <Ionicons
                  name={"chevron-down-outline"}
                  size={12}
                  color={"black"}
                />
              </Text>
            </TouchableHighlight>

            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(2)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Estilo{" "}
                <Ionicons
                  name={"chevron-down-outline"}
                  size={12}
                  color={"black"}
                />
              </Text>
            </TouchableHighlight>

            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(3)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Material{" "}
                <Ionicons
                  name={"chevron-down-outline"}
                  size={12}
                  color={"black"}
                />
              </Text>
            </TouchableHighlight>
          </View>
          <View style={styles.viewRowFilters}>
            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(4)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Filtro{" "}
                <Ionicons name={"funnel-outline"} size={12} color={"black"} />
              </Text>
            </TouchableHighlight>
          </View>
        </View>
      </View>

      <Dividers style={styles.subDividers1} />

      {optionOpen == 1 ? (
        <Order queryOrder={queryOrder} setQueryOrder={setQueryOrder} />
      ) : (
        <View></View>
      )}

      {optionOpen == 2 ? (
        <Style queryStyle={queryStyle} setQueryStyle={setQueryStyle} />
      ) : (
        <View></View>
      )}

      {optionOpen == 3 ? (
        <Material
          queryMaterial={queryMaterial}
          setQueryMaterial={setQueryMaterial}
        />
      ) : (
        <View></View>
      )}

      {data.length != 0 ? (
        <ResultProducts
          data={data}
          queryOrder={queryOrder}
          queryStyle={queryStyle}
          queryMaterial={queryMaterial}
          query={query}
          store={store}
          isStart={true}
          {...props}
        />
      ) : loading ? (
        <Loading />
      ) : (
        <NotResult />
      )}
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    headerShown: true,
    headerTitleAlign: "center",

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Back"
          iconName={"chevron-back-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Home");
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Search"
          iconName={"ios-search"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
        <Item
          title="Search"
          iconName={"cart-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

const styles = StyleSheet.create({
  subDividers1: {
    height: height * 0.0009,
    opacity: 0.1,
  },

  viewMain: {
    flex: 0.07,
    backgroundColor: "white",
  },

  viewRowOption: {
    flex: 0.8,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  viewRowFirst: {
    flex: 1,
    flexDirection: "row",
    paddingVertical: height * 0.012,
  },

  viewRowFilters: {
    flex: 0.2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  touchableButton: {
    flex: 0,
  },

  text: {
    fontSize: width * 0.037,
    textTransform: "capitalize",
    fontWeight: "500",
    opacity: 0.6,
  },
});

export default Result;
