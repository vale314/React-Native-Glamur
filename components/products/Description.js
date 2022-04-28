import React from "react";
import { View, StyleSheet, Text, Dimensions, TouchableHighlight } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const Description = (props) => {
  const { tags } = props;

  const onPress = () => {
    console.log("Description");
  };

  const returnTags = () => {
    if (!Array.isArray(tags)) return;

    return tags.map((tag, i) => {
      return <Text style={styles.textTag}>{tag}</Text>;
    });
  };

  return (
    <View style={styles.viewMain}>
      <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#dadada">
        <View style={styles.viewTitle}>
          <Text style={styles.textDescripction}>Descripción</Text>

          <View style={styles.viewTags}>
            {returnTags()}
            <Text> </Text>
            <Ionicons name="chevron-forward-outline" size={14} color="black" />
          </View>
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
    marginTop: 0,
    marginRight: 3,
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  viewTags: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },

  textDescripction: {
    opacity: 1,
    fontSize: width * 0.04,
    marginLeft: 5,
    textTransform: "capitalize",
  },

  textTag: {
    opacity: 0.7,
    fontSize: width * 0.028,
    marginLeft: 8,
    textTransform: "capitalize",
  },
});

export default Description;
