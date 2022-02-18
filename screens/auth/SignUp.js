import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  TouchableHighlight,
  ScrollView,
} from "react-native";
import Card from "../../components/UI/Card";
import Input from "../../components/UI/Input";
import Colors from "../../constants/Colors";

const { width, height } = Dimensions.get("screen");

const SignUp = () => {
  return (
    <View style={styles.viewSafe}>
      <View style={styles.header}></View>
      <View style={styles.viewText}>
        <Text style={styles.textLogin}>Login</Text>
        <Text style={styles.textInfo}>Un mundo diferente de la moda</Text>
      </View>

      <View style={styles.viewCard}>
        <Card style={styles.cardContainer}>
          <Input
            id="email"
            label="E-Mail"
            keyboardType="email-address"
            required
            email
            autoCapitalize="none"
            errorText="Please enter a valid email address."
            // onInputChange={inputChangeHandler}
            initialValue=""
          />
          <Input
            id="email"
            label="E-Mail"
            keyboardType="email-address"
            required
            email
            autoCapitalize="none"
            errorText="Please enter a valid email address."
            // onInputChange={inputChangeHandler}
            initialValue=""
          />
        </Card>
      </View>

      <View style={styles.viewTouch}>
        <TouchableHighlight
          style={styles.touchableLogin}
          onPress={(e) => console.log(e)}
          underlayColor="#fff"
        >
          <Text style={styles.titleLoginButton}>Login</Text>
        </TouchableHighlight>
      </View>

      <View style={styles.footer}>
        <Text style={styles.textInfoCuenta}>No tienes una cuenta?</Text>
        <Text style={styles.textInfoLink}>Crea una</Text>
      </View>
    </View>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "SignUp",
  headerTitleAlign: "center",
};

const styles = StyleSheet.create({
  header: {
    // backgroundColor: "red",
    flex: 0.7,
  },
  viewSafe: {
    flex: 1,
    // backgroundColor: "orange",
  },

  viewText: {
    // backgroundColor: "white",
    flex: 1,

    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "flex-end",

    paddingLeft: width * 0.1,
  },

  textLogin: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.11,
  },

  textInfo: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.05,
    opacity: 0.5,
  },

  viewCard: {
    // backgroundColor: "red",

    flex: 3,
    flexDirection: "column",

    justifyContent: "center",
    alignItems: "center",
  },

  cardContainer: {
    // backgroundColor: "green",

    width: width * 0.8,
    maxWidth: 400,
    maxHeight: 400,
    padding: 20,
  },

  viewTouch: {
    // backgroundColor: "yellow",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",

    // marginTop: -50,
  },

  touchableLogin: {
    // marginTop: height * 0.05,
    marginRight: width * 0.11,

    borderRadius: 85,
    shadowRadius: 8,

    backgroundColor: "#FCB045",

    paddingBottom: 10,
    paddingTop: 10,

    minWidth: 100,
    width: 140,
  },

  titleLoginButton: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.05,

    elevation: 5,
    textAlign: "center",
    color: "white",
  },

  footer: {
    // backgroundColor: "green",

    flex: 1,
    flexDirection: "row",

    justifyContent: "center",
    alignItems: "flex-end",
  },

  textInfoCuenta: {
    fontFamily: "BebasNeue-Regular",

    fontSize: width * 0.05,
    opacity: 0.5,
  },

  textInfoLink: {
    fontFamily: "BebasNeue-Regular",
    fontSize: width * 0.05,
    color: "#D29352",

    paddingLeft: 5,
  },
});

export default SignUp;
