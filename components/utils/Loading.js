import React, { useEffect, useRef } from "react";
import { StyleSheet, View, Dimensions, Text } from "react-native";
import LottieView from "lottie-react-native";

const { width, height } = Dimensions.get("screen");

const Loading = (props) => {
  const animation = useRef(null);

  useEffect(() => {
    animation.current.play();
  }, [animation]);

  return (
    <View style={styles.animationContainer}>
      <LottieView
        ref={animation}
        style={{
          width: width,
          height: width * 0.5,
        }}
        source={require("../../assets/lotties/cat-loading.json")}
      />
      <Text style={styles.text}>Cargando...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  animationContainer: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  text: {
    fontSize: width * 0.05,
  },
});

export default Loading;
