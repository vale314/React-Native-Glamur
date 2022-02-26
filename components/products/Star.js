import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ViewStars from "../UI/ViewStars";

const { width } = Dimensions.get("screen");

const Star = (props) => {
  const { numStars, numComments, size, color } = props;

  const onPress = () => {
    console.log("reviews");
  };

  return (
    <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#fff">
      <View style={styles.viewMain}>
        <ViewStars numStar={numStars} size={size} color={color} />

        <Text style={styles.comments}> ({numComments})</Text>
        <Ionicons name="chevron-forward-outline" size={14} color="black" />
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "row",
    flex: 0,
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
  },

  comments: {
    fontSize: width * 0.026,
    opacity: 0.8,
    color: "black",
  },
});

export default Star;
