import React, { useEffect } from "react";
import { View, StyleSheet, Text, Dimensions, TouchableHighlight } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("screen");

const Size = (props) => {
  const { sizes, currentSize, onPressSizes } = props;

  const onPress = () => {
    console.log("Sizes");
  };

  const returnSizes = () => {
    if (sizes == undefined || sizes == null || sizes == -1) return <View></View>;

    return sizes.map((size, i) => {
      return (
        <TouchableHighlight underlayColor="#fff" onPress={(e) => onPressSizes(size)}>
          <Text style={[styles.size, size == currentSize ? styles.active : styles.empty]} key={i}>
            {size}
          </Text>
        </TouchableHighlight>
      );
    });
  };

  return (
    <View>
      {sizes != -1 ? (
        <View style={styles.viewMain}>
          <View style={styles.viewRow}>
            <Text style={styles.textSize}>Tallas</Text>
            <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="transparent">
              <View style={styles.touchable}>
                <Text style={styles.textCheckSize}>Checar mi talla</Text>
                <Ionicons name="chevron-forward-outline" size={15} color="black" />
              </View>
            </TouchableHighlight>
          </View>

          <View style={styles.viewSizes}>{returnSizes()}</View>
        </View>
      ) : (
        <View></View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "column",
    flex: 0,
    justifyContent: "space-between",
    marginTop: 15,
    // backgroundColor: "blue",
  },

  viewSizes: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginTop: 15,
    // backgroundColor: "green",
    width: width * 0.8,
  },

  viewRow: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 0,
  },

  textSize: {
    opacity: 1,
    fontSize: width * 0.037,
    textTransform: "capitalize",
  },

  textCheckSize: {
    opacity: 0.6,
    fontSize: width * 0.033,
    textTransform: "capitalize",
  },

  touchable: {
    flex: 0,
    flexDirection: "row",
    alignItems: "center",
  },

  size: {
    borderRadius: 15,
    borderColor: "#c5c5c5",
    borderWidth: 1,
    paddingHorizontal: height * 0.02,
    paddingVertical: height * 0.006,

    marginRight: height * 0.02,
  },

  active: {
    borderColor: "black",
    borderWidth: 1.3,
  },

  empty: {},
});

export default Size;
