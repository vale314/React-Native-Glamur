import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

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

const Recommend = (props) => {
  const { params } = props.route;

  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState([]);
  const [offset, setOffset] = useState(1);
  const [isListEnd, setIsListEnd] = useState(false);

  useEffect(() => {
    // console.log("ReviewsScreen For Product: " + params.productId);

    //if params doest exist return 404
    if (params == undefined || !params.hasOwnProperty("productId")) {
      props.navigation.navigate("Product404Navigator");
      return null;
    }

    setDataSource(dataRecommendProductsProduct);
  }, []);

  const getData = () => {
    console.log(offset);
    if (!loading && !isListEnd) {
      console.log('getData');
      setLoading(true);
      // Service to get the data from the server to render https://aboutreact.com/infinite-list-view/

      console.log('https://aboutreact.herokuapp.com/getpost.php?offset='
      + offset);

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

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Recommend Product Screen </Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    title: "Recommend",
    headerBackTitleVisible: false,
    headerTitle: "ProductOverview",
    headerTitleAlign: "center",

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Search"
          iconName={"ios-search"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

const styles = StyleSheet.create({
  viewTitle: {
    marginHorizontal: 12,
    paddingBottom: height * 0.011,
  },

  subDividers1: {
    height: height * 0.003,
  },
})

export default Recommend;
