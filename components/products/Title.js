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

const Title = (props) => {
  const { title } = props;

  const onPress = () => {
    console.log("Share");
  };

  return (
    <View style={styles.viewMain}>
      <View style={styles.viewTitle}>
        <Text style={styles.text}>{title}</Text>
        <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#fff">
          <Ionicons name="share-social-outline" size={22} color="black" />
        </TouchableHighlight>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "column",
    flex: 0,
    justifyContent: "space-between",
    marginTop: 10,
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 0,
  },

  text: {
    opacity: 0.6,
    fontSize: width * 0.033,
    textTransform: "capitalize",
  },
});

export default Title;
