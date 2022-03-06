import React from "react";
import { View, StyleSheet } from "react-native";
import CardImg from "./CardImg";

const TwoCards = (props) => {
  const { cards, onPress, width, height } = props;

  return (
    <View style={styles.rowCards}>
      {cards.map((item, idx) => (
        <CardImg
          touchable={styles.touchable}
          onPress={onPress}
          srcImage={item.srcImage}
          id={idx}
          width={width}
          height={height}
          resizeMode={"cover"}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  rowCards: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  touchable: {},
});

export default TwoCards;
