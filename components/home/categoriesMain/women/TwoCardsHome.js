import React from "react";
import { Dimensions } from "react-native";
import TwoCards from "../../../UI/TwoCards";

const { width, height } = Dimensions.get("screen");

const cards = [
  {
    srcImage: "https://i.imgur.com/WXVJQiW.png",
    title: "Liquidacion",
  },
  {
    srcImage: "https://i.imgur.com/kP34ExV.png",
    title: "50% De Descuento",
  },
];

const TwoCardsHome = (props) => {
  const onPress = (e, id) => {
    console.log(cards[id].title);
  };

  return (
    <TwoCards
      onPress={onPress}
      cards={cards}
      width={width * 0.49}
      height={height * 0.18}
    />
  );
};

export default TwoCardsHome;
