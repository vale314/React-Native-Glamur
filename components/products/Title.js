import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const Title = (props) => {
  const { title, isOffer, price, oldPrice } = props;
  return (
    <View style={styles.viewMain}>
      <View style={styles.viewTitle}>
        <Text>{title}</Text>
        <Ionicons name="close-circle" size={22} color="black" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default Title;
