import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import Reviews from "../../components/products/Reviews";
import Dividers from "../../components/UI/Dividers";
import HeaderButton from "../../components/UI/HeaderButton";

const { width, height } = Dimensions.get("screen");

const reviews = [
  {
    imgArray: [
      "https://i.imgur.com/v8iOidg.jpg",
      "https://i.imgur.com/v8iOidg.jpg",
    ],
    username: "Gise",
    numStars: 5,
    date: "24/02/2022",
    color: "Azul",
    size: "M",
    review:
      "Muy buena la prenda, me ha gustado bastante la verdad es que tiene mas caldiad de lo que yo me esperaba, la pedi en color azul y cabe señalar que fue lo maximo",
    trueZise: true,
    waist: 71,
    bust: 28,
    hips: 82,
    weight: 59,
    height: 171,
    uofl: "cm",
    uofm: "kg",
    helpful: 504,
    id: 0,
  },
  {
    imgArray: [
      "https://i.imgur.com/v8iOidg.jpg",
      "https://i.imgur.com/v8iOidg.jpg",
    ],
    username: "Daniela",
    numStars: 4,
    date: "21/02/2022",
    color: "Rojo",
    size: "S",
    review: "Muy buena la prenda, me ha gustado bastante la verdad",
    trueZise: false,
    waist: 21,
    bust: 32,
    hips: 82,
    weight: 59,
    height: 171,
    uofl: "cm",
    uofm: "kg",
    helpful: 12,
    id: 1,
  },

  {
    imgArray: [
      "https://i.imgur.com/v8iOidg.jpg",
      "https://i.imgur.com/v8iOidg.jpg",
    ],
    username: "Corin",
    numStars: 5,
    date: "7/02/2022",
    color: "Verde",
    size: "M",
    review:
      "Muy buena la prenda, me ha gustado bastante la verdad, me quedo super bien",
    trueZise: true,
    waist: 80,
    bust: 54,
    hips: 82,
    weight: 59,
    height: 171,
    uofl: "cm",
    uofm: "kg",
    helpful: 3,
    id: 2,
  },
];

const ReviewsScreen = (props) => {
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

    setDataSource(reviews);
  }, []);

  const getData = () => {
    console.log(offset);
    if (!loading && !isListEnd) {
      // console.log('getData');
      setLoading(true);
      // Service to get the data from the server to render https://aboutreact.com/infinite-list-view/

      // console.log('https://aboutreact.herokuapp.com/getpost.php?offset='
      // + offset);

          if (offset * 3 < 9) {
            setOffset(offset + 1);

            setDataSource([...dataSource, ...reviews]);
            setLoading(false);
          } else {
            setIsListEnd(true);
            setLoading(false);
          }

    }
  };
  
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
     <Dividers style={styles.subDividers1} />
        <View style={styles.viewTitle}>
          <Reviews reviews={dataSource} {...props} getData={getData}/>
        </View>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    title: "Reviews",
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

export default ReviewsScreen;
