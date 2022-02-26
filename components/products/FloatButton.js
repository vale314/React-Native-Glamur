import React, { useEffect } from "react";
import {
  StyleSheet,
  Dimensions,
  View,
  Text,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("screen");

const FloatButton = (props) => {
  //   const { scrollY } = props;

  //   useEffect(() => {
  //     console.log(scrollY);
  //   }, [scrollY]);

  const { id } = props;

  const onPressWhishList = () => {
    console.log("WhishList: " + id);
  };

  const onPressAddToCart = () => {
    console.log("onPressAddToCart: " + id);
  };

  return (
    <View style={styles.viewMain}>
      <TouchableHighlight
        underlayColor={"transparent"}
        style={styles.touchLike}
        onPress={onPressWhishList}
      >
        <Ionicons name="heart-outline" size={24} color="black" />
      </TouchableHighlight>

      <TouchableHighlight
        underlayColor={"transparent"}
        style={styles.touch}
        onPress={onPressAddToCart}
      >
        <Text style={styles.text}>Agregar Al Carrito</Text>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "white",
    marginTop: 15,
  },

  touch: {
    height: height * 0.04,
    backgroundColor: "black",
    flex: 0.8,
    justifyContent: "center",
  },

  touchLike: {
    height: height * 0.04,
    backgroundColor: "white",
    flex: 0.1,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    color: "white",
    textAlign: "center",
  },
});

export default FloatButton;
