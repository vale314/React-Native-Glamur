import React, { useState, useEffect } from "react";
import { View, Dimensions, Text, ScrollView, StyleSheet } from "react-native";

import CarouselHorizontalBannerStore from "../../UI/CarouselHorizontalBannerStore";
import FlatList2ColVerticalStores from "../../UI/FlatList2ColVerticalStores";

const { width, height } = Dimensions.get("screen");

const data = [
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
];

const CarouselHorizontal = (props) => {
  const { styleViewCarousel } = props;
  const onPress = () => {};

  return (
    <View style={[styles.viewCarousel, styleViewCarousel]}>
      <CarouselHorizontalBannerStore
        data={data}
        width={width * 0.28}
        height={height * 0.13}
        resizeMode={"cover"}
        onPress={onPress}
        sizeStar={11}
        colorStar={"white"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  viewCarousel: {
    paddingLeft: width * 0.02,
    paddingTop: height * 0.01,
  },
});

export default CarouselHorizontal;
