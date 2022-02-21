import React from "react";
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const PolicyReturns = () => {
  const onPress = () => {
    console.log("PolicyReturns");
  };

  return (
    <View style={styles.viewMain}>
      <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#fff">
        <View style={styles.viewTitle}>
          <Ionicons name="return-up-back-outline" size={20} color="green" />
          <Text style={styles.textShipping}>Devoluciones Gratis</Text>
        </View>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "column",
    flex: 0,
    justifyContent: "space-between",
    marginTop: 5,
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginTop: 10,
  },

  textShipping: {
    opacity: 1,
    fontSize: width * 0.033,
    marginLeft: 5,
    textTransform: "capitalize",
  },
});

export default PolicyReturns;
