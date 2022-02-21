import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const Star = (props) => {
  const { stars, numComments } = props;
  const [numStar, setNumStar] = useState(0);

  useEffect(() => {
    setNumStar(stars);
  }, []);

  const onPress = () => {
    console.log("reviews");
  };

  const numberStar = () => {
    return Array.from(Array(numStar), (e, i) => {
      return (
        <Ionicons
          name="star"
          size={13}
          color="black"
          key={i}
          style={styles.star}
        />
      );
    });
  };

  return (
    <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#fff">
      <View style={styles.viewMain}>
        {numberStar()}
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

  star: {
    marginRight: 3,
  },
});

export default Star;
