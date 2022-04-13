import React from "react";
import { View, StyleSheet, Text, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Star from "./Star";

const { width } = Dimensions.get("screen");

const Price = (props) => {
  const { numStars, price, currency, numComments } = props;
  return (
    <View style={styles.viewMain}>
      <View style={styles.viewTitle}>
        <Text style={styles.price}>
          {currency} {price}
        </Text>
        <Star numStars={numStars} size={13} numComments={numComments} color={"black"} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "column",
    flex: 0,
    justifyContent: "space-between",
    marginTop: 0,
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 0,
  },

  price: {
    opacity: 1,
    fontSize: width * 0.045,
    textTransform: "uppercase",
    fontWeight: "bold",
  },
});

export default Price;
