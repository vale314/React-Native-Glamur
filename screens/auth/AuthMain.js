import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableHighlight,
  ImageBackground,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("screen");

const AuthMain = () => {
  return (
    <ImageBackground
      source={{
        uri: "https://i.imgur.com/hO4Es7I.jpg",
      }}
      style={styles.viewSafe}
    >
      <LinearGradient
        colors={["black", "transparent"]}
        style={styles.footer}
        start={{ x: 0, y: 0.8 }}
        end={{ x: 0, y: 0.5 }}
      >
        <View style={styles.viewTextFooter}>
          <Text style={styles.textLoginFooter}>GLAMOUR</Text>
          <Text style={styles.textInfoFooter}>
            Un mundo diferente de la moda, estas listo para ingresar a la
            aplicación mas grande moda.
          </Text>
        </View>

        <View style={styles.footerView}>
          <TouchableHighlight
            style={styles.touchableSignup}
            onPress={(e) => console.log(e)}
            underlayColor="#fff"
          >
            <Text style={styles.titleLoginButtonSignup}>Login</Text>
          </TouchableHighlight>

          <TouchableHighlight
            style={styles.touchableLogin}
            onPress={(e) => console.log(e)}
            underlayColor="#fff"
          >
            <Text style={styles.titleLoginButtonLogin}>Login</Text>
          </TouchableHighlight>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "AuthMain",
  headerTitleAlign: "center",
};

const styles = StyleSheet.create({
  viewSafe: {
    flex: 1,
  },

  touchableLogin: {
    marginRight: width * 0.11,

    borderRadius: 85,
    shadowRadius: 8,

    backgroundColor: "black",
    borderColor: "white",
    borderWidth: 1,

    paddingBottom: 10,
    paddingTop: 10,

    minWidth: 100,
    width: 140,
  },

  touchableSignup: {
    marginRight: width * 0.11,

    borderRadius: 85,
    shadowRadius: 8,

    backgroundColor: "white",

    paddingBottom: 10,
    paddingTop: 10,

    minWidth: 100,
    width: 140,
  },

  titleLoginButtonSignup: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.05,

    elevation: 5,
    textAlign: "center",
    color: "black",
  },

  titleLoginButtonLogin: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.05,

    elevation: 5,
    textAlign: "center",
    color: "white",
  },

  footerView: {
    flexDirection: "row",
  },

  footer: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: height * 0.04,

    paddingLeft: width * 0.03,
    paddingRight: width * 0.03,
  },

  viewTextFooter: {
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-end",
  },

  textLoginFooter: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.11,
    color: "white",
  },

  textInfoFooter: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.05,
    opacity: 0.8,
    color: "white",
    marginTop: 4,
    marginBottom: 30,
  },
});

export default AuthMain;
