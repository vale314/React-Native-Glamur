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

const SizeGuide = (props) => {
  const { tags } = props;

  const onPress = () => {
    console.log("SizeGuide");
  };

  return (
    <View style={styles.viewMain}>
      <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#dadada">
        <View style={styles.viewTitle}>
          <Text style={styles.textDescripction}>Guia De Tallas</Text>
          <Ionicons name="chevron-forward-outline" size={14} color="black" />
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
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  textDescripction: {
    opacity: 1,
    fontSize: width * 0.04,
    marginLeft: 5,
    textTransform: "capitalize",
  },
});

export default SizeGuide;
