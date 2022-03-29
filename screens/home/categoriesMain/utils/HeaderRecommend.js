import React from "react";
import { StyleSheet, Dimensions, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const HeaderRecommend = () => (
  <Text style={styles.titleRecommend}>
    <Ionicons name={"color-filter"} size={12} color={"black"} />
    &nbsp;Recomendados&nbsp;
    <Ionicons name={"color-filter"} size={12} color={"black"} />
  </Text>
);

const styles = StyleSheet.create({
  titleRecommend: {
    textAlign: "center",
    fontSize: width * 0.04,
    fontWeight: "bold",
    paddingTop: 15,
    paddingBottom: 25,
  },
});

export default HeaderRecommend;
