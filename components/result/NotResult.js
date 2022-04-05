import React from "react";
import { StyleSheet, View, Text, Dimensions } from "react-native";

const { width } = Dimensions.get("screen");

const NotResult = (props) => (
  <View style={styles.viewMain}>
    <Text style={styles.text}>Producto No Encontrado</Text>
  </View>
);

const styles = StyleSheet.create({
  viewMain: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  text: {
    fontSize: width * 0.05,
    textAlign: "center",
    alignItems: "center",
  },
});

export default NotResult;
