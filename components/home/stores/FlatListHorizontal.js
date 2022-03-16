import React, { useState, useEffect } from "react";
import { Text, Dimensions, StyleSheet } from "react-native";
import getUrl from "../../../utils/url";
import FlatList2ColVerticalStores from "../../../components/UI/FlatList2ColVerticalStores";

const { width, height } = Dimensions.get("screen");

const dataStatic = [
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 1,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 2,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 3,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 4,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 5,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 6,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 7,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 8,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 9,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 10,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 11,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 12,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 13,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 14,
  },
  {
    srcImage: "https://i.imgur.com/rCLewBg.jpg",
    nameStore: "Glamur's store",
    lowPrice: 30,
    highPrice: 500,
    currencySimbol: "$",
    isDeluxe: "deluxe",
    numberStar: "4.9",
    id: 15,
  },
];

const FlatListHorizontal = (props) => {
  const { headerComponent, navigation } = props;

  const [loading, setLoading] = useState(false);
  const [data, setDataSource] = useState([]);
  const [offset, setOffset] = useState(1);
  const [isListEnd, setIsListEnd] = useState(false);

  const onPress = (item) => {
    navigation.navigate("ResultNavigator", { title: item.nameStore });
  };

  const getUrlResult = () => {
    let url = `${getUrl()}/api/stores?offset=${offset}`;
    return url;
  };

  const getDataInitial = () => {
    let url = getUrlResult();
    setDataSource(dataStatic);
  };

  useEffect(() => {
    getDataInitial();
  }, []);

  const getData = () => {
    if (!loading && !isListEnd) {
      console.log("getData Offset:" + offset);

      setLoading(true);

      let url = getUrlResult();

      if (offset * 3 < 15) {
        setOffset(offset + 1);

        setDataSource([...data, ...dataStatic]);
        setLoading(false);
      } else {
        setIsListEnd(true);
        setLoading(false);
      }
    }
  };

  if (data.length < 1) return <Text>Cargando</Text>;

  return (
    <FlatList2ColVerticalStores
      data={data}
      width={width * 0.4}
      height={height * 0.18}
      resizeMode={"cover"}
      getData={getData}
      onEndReachedThreshold={0.5}
      onPress={onPress}
      headerComponent={headerComponent}
      styleHeaderComponent={style.styleHeaderComponent}
    />
  );
};

const style = StyleSheet.create({
  styleHeaderComponent: {
    marginBottom: height * 0.01,
    marginTop: height * 0.019,
  },
});

export default FlatListHorizontal;
