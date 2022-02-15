import React from "react";
import { View, Dimensions, StyleSheet } from "react-native";
import CardImg from "../UI/CardImg";
import ImageBanner from "../UI/ImageBanner";

const { width, height } = Dimensions.get("screen");

const TwoCardsHome = () => {
  const onPress = (e, id) => {
    console.log(id);
  };

  return (
    <View style={styles.rowCards}>
      <CardImg
        touchable={styles.touchable}
        onPress={onPress}
        srcImage={"https://i.imgur.com/WXVJQiW.png"}
        id={"01"}
        resizeMode={"cover"}
        width={width * 0.49}
        height={height * 0.18}
      />

      <CardImg
        touchable={styles.touchable}
        onPress={onPress}
        srcImage={"https://i.imgur.com/kP34ExV.png"}
        id={"02"}
        resizeMode={"cover"}
        width={width * 0.49}
        height={height * 0.18}
      />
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

export default TwoCardsHome;
