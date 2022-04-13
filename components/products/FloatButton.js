import React, { useEffect } from "react";
import { StyleSheet, Dimensions, View, Text, TouchableHighlight, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("screen");

const FloatButton = (props) => {
  //   const { scrollY } = props;

  //   useEffect(() => {
  //     console.log(scrollY);
  //   }, [scrollY]);

  const { id, currentSize, title, phone } = props;

  const onPressWhishList = () => {
    console.log("WhishList: " + id);
  };

  const onPressAddToCart = () => {
    console.log("onPressAddToCart: " + id);
  };

  const onPressMsg = () => {
    Linking.openURL(
      `https://api.whatsapp.com/send?phone=+${phone}&text=Vengo%20De%20glamur.com,%20me%20intereso%20tu%20producto%20${title},%20en%20el%20tama%C3%B1o%20${currentSize}`
    );
  };

  return (
    <View style={styles.viewColumn}>
      <View style={styles.viewMain}>
        <TouchableHighlight underlayColor={"transparent"} style={styles.touchLike} onPress={onPressWhishList}>
          <Ionicons name="heart-outline" size={24} color="black" />
        </TouchableHighlight>

        <TouchableHighlight underlayColor={"transparent"} style={styles.touch} onPress={onPressAddToCart}>
          <Text style={styles.text}>Agregar Al Carrito</Text>
        </TouchableHighlight>
      </View>

      <View style={[styles.viewMain, styles.viewMain1]}>
        <TouchableHighlight underlayColor={"transparent"} style={styles.touch2} onPress={onPressMsg}>
          <Text style={styles.text}>Enviar Mensaje</Text>
        </TouchableHighlight>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewColumn: {
    flex: 0,
    flexDirection: "column",
  },

  viewMain1: {
    justifyContent: "flex-end",
    marginRight: width * 0.03,
  },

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

  touch2: {
    height: height * 0.04,
    backgroundColor: "black",
    flex: 0.83,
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
