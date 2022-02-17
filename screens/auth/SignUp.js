import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  TouchableHighlight,
} from "react-native";
import Card from "../../components/UI/Card";
import Input from "../../components/UI/Input";

const { width, height } = Dimensions.get("screen");

const SignUp = () => {
  return (
    <SafeAreaView style={styles.viewSafe}>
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
    </SafeAreaView>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "SignUp",
  headerTitleAlign: "center",
};

const styles = StyleSheet.create({
  viewSafe: {
    flex: 1,
    backgroundColor: "orange",
  },

  viewText: {
    backgroundColor: "white",
    flex: 1,

    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "flex-end",

    paddingLeft: width * 0.1,
  },

  textLogin: {
    backgroundColor: "blue",
  },

  textInfo: {
    backgroundColor: "blue",
  },

  viewCard: {
    flexDirection: "column",
    flex: 3,

    justifyContent: "center",
    backgroundColor: "red",
    alignItems: "center",
  },

  cardContainer: {
    width: width * 0.8,
    maxWidth: 400,
    maxHeight: 400,
    padding: 20,
    backgroundColor: "green",
  },

  viewTouch: {
    backgroundColor: "yellow",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  touchableLogin: {
    backgroundColor: "white",

    // marginTop: height * 0.05,
    marginRight: width * 0.11,

    minWidth: 100,
    width: 120,
  },

  titleLoginButton: {
    backgroundColor: "blue",
    textAlign: "center",
  },

  footer: {
    backgroundColor: "green",
    flex: 2,
    flexDirection: "row",

    justifyContent: "center",
    alignItems: "flex-end",
  },

  textInfoCuenta: {},

  textInfoLink: {
    paddingLeft: 5,
  },
});

export default SignUp;
