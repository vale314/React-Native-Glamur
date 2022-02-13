import React from "react";
import {
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ButtonCategories = (props) => {
  const active = props.active;

  const styleActive = active ? styles.active : styles.desactive;

  return (
    <TouchableHighlight
      style={styles.submit}
      onPress={(e) => props.onPress(e, props.id)}
      underlayColor="#fff"
    >
      <View style={styles.view}>
        {props.children}
        <Text style={([{ ...styles.submitText, ...props.style }], styleActive)}>
          {" "}
          {props.title}{" "}
        </Text>
      </View>
    </TouchableHighlight>
  );
};

const { width } = Dimensions.get("screen");

const styles = StyleSheet.create({
  view: {
    marginTop: 0,
    marginBottom: 0,

    paddingTop: 0,
    paddingBottom: 0,

    justifyContent: "center",
    alignItems: "center",
    maxWidth: width * 0.25,
  },

  active: {
    fontWeight: "bold",
    textDecorationLine: "underline",
  },

  desactive: {},

  submit: {
    marginRight: 5,
    marginLeft: 10,
    marginTop: 0,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: "transparent",
    // backgroundColor: "red",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#fff",
  },
  submitText: {
    color: "black",
    textAlign: "center",

    marginTop: 0,
    marginBottom: 0,

    paddingTop: 0,
    paddingBottom: 0,
  },
});

export default ButtonCategories;
