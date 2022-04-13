import React, { useRef, useEffect } from "react";
import { View, Text, Dimensions } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";
import LottieView from "lottie-react-native";
import Dividers from "../../components/UI/Dividers";

const { width, height } = Dimensions.get("screen");

const Product404 = (props) => {
  const seconds = 3000;

  const animation = useRef(null);

  useEffect(() => {
    props.navigation.setOptions({
      title: "No lo encontramos",
    });

    setTimeout(() => {
      props.navigation.reset({
        index: 0,
        routes: [
          {
            name: "IndexNavigator",
            params: {},
          },
        ],
      });
    }, seconds);
  }, []);

  useEffect(() => {
    animation.current.play();
  }, [animation]);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <LottieView
        ref={animation}
        style={{
          width: width,
          height: width * 0.5,
        }}
        source={require("../../assets/lotties/notFoundMen.json")}
      />
      <Dividers />
      <Text>
        No encontramos lo que buscabas {seconds / 1000}s para regresar al inicio
      </Text>
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    headerBackTitleVisible: false,
    headerTitle: "ProductOverview",
    headerTitleAlign: "center",

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Search"
          iconName={"ios-search"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default Product404;
