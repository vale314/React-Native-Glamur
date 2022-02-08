import React from "react";
import {
  Button,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ButtonCategories = (props) => {
  const active = props.active;

  const styleActive = active ? styles.active : styles.desactive;

  return (
    <TouchableHighlight
      style={styles.submit}
      onPress={() => console.log(props.title)}
      underlayColor="#fff"
    >
      <View style={styles.view}>
        <Text style={([styles.submitText], styleActive)}> {props.title} </Text>

        {/* <Text style={([styleActive], styles.view)}> </Text> */}
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  view: {
    marginTop: 0,
    marginBottom: 0,

    paddingTop: 0,
    paddingBottom: 0,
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
