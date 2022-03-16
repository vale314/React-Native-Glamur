import React, { useState } from "react";
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableHighlight,
} from "react-native";

import Dividers from "../../components/UI/Dividers";

const { width, height } = Dimensions.get("screen");

const listStyle = [
  {
    title: "Todos",
    query: "all",
  },
  {
    title: "Sexy",
    query: "sexy",
  },
  {
    title: "Casual",
    query: "casual",
  },
  {
    title: "Formal",
    query: "formal",
  },
];

const Style = (props) => {
  const { setQueryStyle, queryStyle } = props;

  const onPress = (query) => {
    setQueryStyle(query);
  };

  return (
    <View style={styles.viewOrdenar}>
      {listStyle.map((i, idx) => (
        <View key={idx}>
          <TouchableHighlight
            onPress={() => onPress(i.query)}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text
              style={[
                styles.textOptions,
                i.query == queryStyle ? { opacity: 1 } : {},
              ]}
            >
              {i.title}
            </Text>
          </TouchableHighlight>

          <Dividers style={styles.subDividers1} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  textOptions: {
    fontSize: width * 0.041,
    fontWeight: "700",
    opacity: 0.55,
    textTransform: "capitalize",
  },

  subDividers1: {
    height: height * 0.003,
    marginHorizontal: height * 0.01,
  },

  touchableOptions: {
    paddingVertical: height * 0.008,
    paddingLeft: height * 0.02,
  },

  viewOrdenar: {
    marginTop: height * 0.045,
    position: "absolute",
    zIndex: 999,
    backgroundColor: "#fefefe",
    flex: 1,
    width: width,
  },
});

export default Style;
