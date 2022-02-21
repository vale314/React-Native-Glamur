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
      <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#dadada">
        <View style={styles.viewTitle}>
          <Ionicons name="return-up-back-outline" size={20} color="green" />
          <Text style={styles.textShipping}>
            Devoluciones Gratis{" "}
            <Ionicons name="chevron-forward-outline" size={14} color="black" />
          </Text>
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
    marginTop: 11,
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },

  textShipping: {
    opacity: 1,
    fontSize: width * 0.033,
    marginLeft: 5,
    textTransform: "capitalize",
  },
});

export default PolicyReturns;
