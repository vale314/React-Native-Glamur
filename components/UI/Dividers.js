import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";

const { height } = Dimensions.get("screen");

const Dividers = (props) => {
  return <View style={{ ...styles.card, ...props.style }}></View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "black",
    opacity: 0.04,
    height: height * 0.012,
  },
});

export default Dividers;
