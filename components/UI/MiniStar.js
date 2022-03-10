import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const MiniStar = (props) => {
  const { width, height, numberStar, styleView, sizeStar, colorStar } = props;

  return (
    <View style={[styles.styleView]}>
      <Text style={styles.styleText}>
        <Ionicons name="star" size={sizeStar} color={colorStar} /> {numberStar}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  styleView: {
    flex: 0,
    backgroundColor: "#FF6969",
    borderColor: "#FF6969",
    borderWidth: 1,
    borderRadius: 10,
    textAlign: "center",
    padding: 1.333,
  },

  styleText: {
    flex: 0,
    flexDirection: "row",
    fontSize: width * 0.03,
    color: "white",
    fontWeight: "700",
  },
});

export default MiniStar;
