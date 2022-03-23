import React, { useState, useEffect, useReducer, useCallback } from "react";

import {
  ScrollView,
  View,
  KeyboardAvoidingView,
  StyleSheet,
  Alert,
  Text,
  Dimensions,
  TouchableHighlight,
  ImageBackground,
  ActivityIndicator,
} from "react-native";

import { useDispatch } from "react-redux";

import Card from "../../components/UI/Card";
import Input from "../../components/UI/Input";
import Colors from "../../constants/Colors";

import * as authActions from "../../store/actions/auth";

const { width, height } = Dimensions.get("screen");

const FORM_INPUT_UPDATE = "FORM_INPUT_UPDATE";

const formReducer = (state, action) => {
  if (action.type === FORM_INPUT_UPDATE) {
    const updatedValues = {
      ...state.inputValues,
      [action.input]: action.value,
    };
    const updatedValidities = {
      ...state.inputValidities,
      [action.input]: action.isValid,
    };
    let updatedFormIsValid = true;
    for (const key in updatedValidities) {
      updatedFormIsValid = updatedFormIsValid && updatedValidities[key];
    }
    return {
      formIsValid: updatedFormIsValid,
      inputValidities: updatedValidities,
      inputValues: updatedValues,
    };
  }
  return state;
};

const initialStateFormLogin = {
  inputValues: {
    email: "",
    password: "",
    name: "",
    last_name: "",
  },
  inputValidities: {
    email: false,
    password: false,
    name: false,
    last_name: false,
  },
  formIsValid: false,
};

const SignUp = (props) => {
  const { navigation } = props;

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState();

  const dispatch = useDispatch();

  const [formState, dispatchFormState] = useReducer(
    formReducer,
    initialStateFormLogin
  );

  const inputChangeHandler = useCallback(
    (inputIdentifier, inputValue, inputValidity) => {
      dispatchFormState({
        type: FORM_INPUT_UPDATE,
        value: inputValue,
        isValid: inputValidity,
        input: inputIdentifier,
      });
    },
    [dispatchFormState]
  );

  // useEffect(() => {
  //   if (error) {
  //     console.log(error);
  //     Alert.alert("A ocurrido un error!", error, [{ text: "Okay" }]);
  //   }
  // }, [error]);

  const authHandler = async () => {
    var action = authActions.signup(
      formState.inputValues.email,
      formState.inputValues.password,
      formState.inputValues.name,
      formState.inputValues.last_name
    );

    setError(null);
    setIsLoading(true);

    try {
      await dispatch(action);
    } catch (err) {
      setError(err);
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={0}
      style={{ flex: 1 }}
    >
      <ImageBackground
        source={{
          uri: "https://i.imgur.com/hO4Es7I.jpg",
        }}
        style={styles.viewSafe}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.header}></View>
          <View style={styles.viewText}>
            <Text style={styles.textLogin}>Crear Cuenta</Text>
            <Text style={styles.textInfo}>Un mundo diferente de la moda</Text>
          </View>

          <View style={styles.viewCard}>
            <Card style={styles.cardContainer}>
              <Input
                id="name"
                label="Nombre"
                keyboardType="default"
                required
                minLength={5}
                autoCapitalize="words"
                errorText="Ingresa un nombre valido"
                onInputChange={inputChangeHandler}
                initialValue=""
              />
              <Input
                id="last_name"
                label="Apellidos"
                keyboardType="default"
                required
                minLength={3}
                autoCapitalize="words"
                errorText="Ingresa un apellido valido"
                onInputChange={inputChangeHandler}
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
                onInputChange={inputChangeHandler}
                initialValue=""
              />
              <Input
                id="password"
                label="Password"
                keyboardType="default"
                secureTextEntry
                required
                minLength={5}
                autoCapitalize="none"
                errorText="Please enter a valid password."
                onInputChange={inputChangeHandler}
                initialValue=""
              />
            </Card>
          </View>

          <View style={styles.viewTouch}>
            <TouchableHighlight
              style={styles.touchableLogin}
              onPress={authHandler}
              underlayColor="#fff"
            >
              <Text style={styles.titleLoginButton}>
                {isLoading ? (
                  <ActivityIndicator size="small" color={Colors.primary} />
                ) : (
                  "Crear cuenta"
                )}
              </Text>
            </TouchableHighlight>
          </View>

          <View style={styles.footer}>
            <Text style={styles.textInfoCuenta}>Ya tienes cuenta?</Text>
            <TouchableHighlight
              onPress={() => {
                navigation.navigate("Login");
              }}
              underlayColor="#fff"
            >
              <Text style={styles.textInfoLink}>Ingresa</Text>
            </TouchableHighlight>
          </View>
        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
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
    // backgroundColor: "orange",
  },

  header: {
    // backgroundColor: "red",
    flex: 0,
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

    // flex: 1,
    flex: 0,
    marginTop: height * 0.03,
    marginBottom: height * 0.03,
    flexDirection: "column",

    justifyContent: "center",
    alignItems: "center",
  },

  cardContainer: {
    // backgroundColor: "green",

    width: width * 0.8,
    maxWidth: 400,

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

    marginBottom: height * 0.03,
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
