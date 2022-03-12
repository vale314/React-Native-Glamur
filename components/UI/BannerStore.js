import React, { useState, useEffect } from "react";
import {
  View,
  TouchableHighlight,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Card from "./Card";

import ImageBanner from "./ImageBanner";
import MiniStar from "./MiniStar";

const { width, height } = Dimensions.get("screen");

const BannerStore = (props) => {
  const {
    width,
    height,
    srcImage,
    text,
    styleTouchable,
    styleTitleSubCategoria,
    styleTitlePrice,
    resizeMode,
    onPress,
    id,
    underlayColor,
    lowPrice,
    highPrice,
    currencySimbol,
    isDeluxe,
    numberStar,
    sizeStar,
    colorStar,
    styleViewMain,
  } = props;

  const [hiddenTitle, setHiddenTitle] = useState(false);

  useEffect(() => {
    let hidden = false;
    hidden = text == undefined ? true : false;
    setHiddenTitle(hidden);
  }, []);

  return (
    <View style={[styles.styleTouchable, styleViewMain]}>
      <TouchableHighlight
        style={[styleTouchable, styles.styleTouchable]}
        onPress={(e) => onPress(e, id)}
        underlayColor={underlayColor ? underlayColor : "#fff"}
      >
        <Card>
          <ImageBanner
            srcImage={srcImage}
            width={width}
            height={height}
            resizeMode={resizeMode}
          />
          <View style={styles.viewDesc}>
            <View style={styles.viewRowDeluxe}>
              {isDeluxe ? (
                <View style={styles.viewDeluxe}>
                  <Text style={styles.textDeluxe}>
                    <Ionicons name="star" size={sizeStar} color={colorStar} />{" "}
                    {isDeluxe}
                  </Text>
                </View>
              ) : (
                <Text></Text>
              )}

              <MiniStar
                numberStar={numberStar}
                sizeStar={sizeStar}
                colorStar={colorStar}
              />
            </View>

            <Text
              style={[
                styleTitleSubCategoria,
                styles.styleTitleSubCategoria,
                hiddenTitle ? { display: "none" } : { display: "flex" },
              ]}
            >
              {text}
            </Text>

            <Text
              style={[
                styleTitlePrice,
                styles.styleTitlePrice,
                hiddenTitle ? { display: "none" } : { display: "flex" },
              ]}
            >
              {currencySimbol}
              {lowPrice}
              {" - "}
              {currencySimbol}
              {highPrice}
            </Text>
            {/* <View style={styles.viewRowStars}>
            <MiniStar numberStar={"4.9"} sizeStar={11} colorStar={"white"} />
            <MiniStar numberStar={"4.9"} sizeStar={11} colorStar={"white"} />
            <MiniStar numberStar={"4.9"} sizeStar={11} colorStar={"white"} />
          </View> */}
          </View>
        </Card>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  styleTouchable: {
    flex: 0,
  },

  styleTitleSubCategoria: {
    textAlign: "center",
    fontSize: width * 0.035,
    fontWeight: "300",
    marginBottom: 3,
    textTransform: "capitalize",
  },

  styleTitlePrice: {
    textAlign: "center",
    fontSize: width * 0.033,
    fontWeight: "600",
    marginBottom: 5,
    textTransform: "capitalize",
  },

  viewDesc: {
    paddingTop: width * 0.01,
    paddingHorizontal: 2,
  },

  viewRowStars: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 5,
  },

  viewRowDeluxe: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: -width * 0.07,
    marginBottom: 10,
  },

  viewDeluxe: {
    flex: 0,
    backgroundColor: "#FF6969",
    paddingHorizontal: 5,
    justifyContent: "center",
    alignContent: "center",
  },

  textDeluxe: {
    color: "white",
    fontSize: width * 0.03,
    fontWeight: "500",
    textTransform: "capitalize",
  },
});

export default BannerStore;
