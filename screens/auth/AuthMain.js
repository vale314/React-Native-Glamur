import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableHighlight,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Video } from "expo-av";

const { width, height } = Dimensions.get("screen");

const AuthMain = ({ navigation }) => {
  // https://valentinalejandror6.sg-host.com/video01.mp4
  return (
    <View style={styles.viewSafe}>
      <Video
        style={styles.backgroundVideo}
        source={{
          uri: "https://valentinalejandror6.sg-host.com/glamour02b.mp4",
        }}
        shouldPlay
        rate={1.0}
        isMuted={true}
        resizeMode="cover"
        isLooping
      />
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
            onPress={() => {
              navigation.navigate("SignUp");
            }}
            underlayColor="#fff"
          >
            <Text style={styles.titleLoginButtonSignup}>Registro</Text>
          </TouchableHighlight>

          <TouchableHighlight
            style={styles.touchableLogin}
            onPress={() => {
              navigation.navigate("Login");
            }}
            underlayColor="#fff"
          >
            <Text style={styles.titleLoginButtonLogin}>Ingresa</Text>
          </TouchableHighlight>
        </View>
      </LinearGradient>
    </View>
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

  backgroundVideo: {
    height: height,
    position: "absolute",
    top: 0,
    left: 0,
    alignItems: "stretch",
    bottom: 0,
    right: 0,
  },
});

export default AuthMain;
