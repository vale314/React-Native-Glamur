import React from "react";
import {
  StyleSheet,
  Dimensions,
  View,
  TouchableHighlight,
  Text,
  FlatList,
  ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ImageBanner from "../UI/ImageBanner";

const { width } = Dimensions.get("screen");

const FlatListProductsHorizontal = (props) => {
  const {
    title,
    data,
    subtitle,
    viewTitle,
    onPressMore,
    onPress,
    onPressTitle,
    productNewsMoreImgBackground,
    productNewsMoreTitle,
    newsTextMain,
    productNewsPrice,
    currency,
    resizeMode,
    titleVieMore,
    imgBackground,
  } = props;

  const touchHandle = (e) => {
    // console.log(e);
  };

  return (
    <View style={styles.newsRowViewMain}>
      <TouchableHighlight
        onPress={(e) => onPressTitle(e)}
        underlayColor="#fff"
        style={[styles.title, viewTitle]}
      >
        <View style={styles.newsRowView}>
          <Text style={[styles.newsTextMain, newsTextMain]}> {title} </Text>
          <Text style={styles.viewAllText}>
            {" "}
            {subtitle}
            <Ionicons
              name={"chevron-forward-outline"}
              size={12}
              color={"black"}
            />
          </Text>
        </View>
      </TouchableHighlight>

      <FlatList
        data={data}
        keyExtractor={(_, i) => {
          _.id.toString();
        }}
        horizontal
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        ListFooterComponent={({ item }) => (
          <TouchableHighlight
            onPress={(e) => onPressMore(e)}
            underlayColor="#fff"
          >
            <View style={styles.productNewsMoreView}>
              <ImageBackground
                source={{ uri: imgBackground }}
                width={props.width}
                height={props.height}
                resizeMode={resizeMode}
                style={[
                  styles.productNewsMoreImgBackground,
                  productNewsMoreImgBackground,
                ]}
              ></ImageBackground>
              <Text style={[styles.productNewsMoreTitle, productNewsMoreTitle]}>
                {titleVieMore}
              </Text>
            </View>
          </TouchableHighlight>
        )}
        renderItem={({ item }) => (
          <TouchableHighlight
            onPress={(e) => onPress(e, item.id)}
            underlayColor="#fff"
          >
            <View style={styles.productNews}>
              <ImageBanner
                source={{ uri: item.img }}
                width={props.width}
                height={props.height}
                resizeMode={resizeMode}
              />
              <Text style={[styles.productNewsPrice, productNewsPrice]}>
                {currency}&nbsp;{item.price}
                {item.categorie ? item.categorie : ""}
              </Text>
            </View>
          </TouchableHighlight>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  title: {},

  newsRowViewMain: {
    flex: 1,
    flexDirection: "column",
    marginBottom: 20,
  },

  newsRowView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 10,
  },

  newsTextMain: {
    textAlign: "left",
    fontSize: width * 0.03,
    fontWeight: "bold",
  },

  viewAllText: {
    textAlign: "right",
    fontWeight: "600",
    fontSize: width * 0.026,
    opacity: 0.5,
    alignItems: "center",
  },

  productNewsMoreView: {
    flex: 1,

    marginLeft: 10,
    marginRight: 10,
  },

  productNewsMoreImgBackground: {
    opacity: 0.3,
  },

  productNewsMoreTitle: {
    textAlign: "center",
    fontWeight: "bold",
    color: "black",
    opacity: 1,
    fontSize: width * 0.036,
    position: "absolute",
    left: 33,
    top: 60,
  },

  productNews: {
    flex: 1,
    paddingLeft: 10,
  },

  productNewsPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
    color: "black",
    fontSize: width * 0.028,
    marginTop: 5,
  },
});

export default FlatListProductsHorizontal;
