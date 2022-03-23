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

const HeaderReviews = (props) => {
  const { numReviews, navigation } = props;

  const onPress = () => {
    navigation.jumpTo("ReviewsOverview");
  };

  return (
    <TouchableHighlight
      style={styles.viewMain}
      onPress={(e) => onPress(e)}
      underlayColor="#dadada"
    >
      <View style={styles.viewTitle}>
        <Text style={styles.textTitle}>Reviews ({numReviews})</Text>
        <Ionicons name="chevron-forward-outline" size={14} color="black" />
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "column",
    flex: 0,
    justifyContent: "space-between",
    marginVertical: 10,
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 10,
  },

  textTitle: {
    fontSize: width * 0.03,
    fontWeight: "bold",
  },
});

export default HeaderReviews;
