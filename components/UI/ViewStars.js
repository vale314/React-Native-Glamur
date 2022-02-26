import React from "react";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ViewStars = (props) => {
  const { numStar, size, color } = props;

  const numberStar = () => {
    return Array.from(Array(numStar), (e, i) => {
      return (
        <Ionicons
          name="star"
          size={size}
          color={color}
          key={i}
          style={styles.star}
        />
      );
    });
  };

  return <View style={styles.viewMain}>{numberStar()}</View>;
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "row",
    flex: 0,
    justifyContent: "space-between",
    alignItems: "center",
  },

  star: {
    marginRight: 3,
  },
});

export default ViewStars;
