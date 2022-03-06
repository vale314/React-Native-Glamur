import React from "react";
import {
  Image,
  View,
  StyleSheet,
  Text,
  Dimensions,
  TouchableHighlight,
  FlatList,
} from "react-native";
import BannerImgText from "./BannerImgText";

import { Ionicons } from "@expo/vector-icons";
import Dividers from "./Dividers";
import ViewStars from "./ViewStars";

const { width, height } = Dimensions.get("screen");

const Review = (props) => {
  const {
    imgArray,
    username,
    numStars,
    date,
    color,
    size,
    review,
    trueZise,
    waist,
    bust,
    hips,
    weight,
    uofl,
    uofm,
    helpful,
    id,
    onPressHelpful,
    onPressImg,
  } = props;

  return (
    <View style={styles.viewMain}>
      <View style={styles.viewSecond}>
        <Text style={styles.username}>
          {username}{" "}
          <ViewStars numStar={numStars} size={12} color={"#f1c232"} />
        </Text>
        <Text style={styles.date}> {date}</Text>
      </View>
      <View style={styles.viewThrid}>
        <Text style={styles.color}>
          Color: {color}
          {" / "}Tamano: {size}
        </Text>
      </View>
      <View style={styles.viewReview}>
        <Text style={styles.textReview}>{review}</Text>
      </View>
      <View style={styles.viewImg}>
        <FlatList
          data={imgArray}
          keyExtractor={(_, i) => {
            i.toString();
          }}
          horizontal
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <BannerImgText
              style={styles.img}
              srcImage={item}
              width={width * 0.24}
              height={height * 0.12}
              resizeMode={"stretch"}
              onPress={onPressImg}
              id={index}
              titleSubCategoria={{ display: "none" }}
            />
          )}
        />
      </View>
      <View style={styles.viewDescriptionTags}>
        <View style={styles.viewColumn}>
          <View style={styles.viewRow}>
            <Text style={styles.textDescripction}>
              Talla Pefecta: {trueZise ? "Si" : "No"}
            </Text>
            <Text style={styles.textDescripction}>
              Cintura: {waist} {uofl}
            </Text>
          </View>

          <View style={styles.viewRow}>
            <Text style={styles.textDescripction}>
              Busto: {bust} {uofl}
            </Text>
            <Text style={styles.textDescripction}>
              Caderas: {hips} {uofl}
            </Text>
          </View>

          <View style={styles.viewRow}>
            <Text style={styles.textDescripction}>
              Peso: {weight} {uofm}
            </Text>
            <Text style={styles.textDescripction}>
              Altura: {props.height} {uofl}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.viewButtonHelp}>
        <TouchableHighlight
          onPress={(e) => {
            onPressHelpful(e, id);
          }}
          style={styles.viewButtonHelp}
          underlayColor={"transparent"}
        >
          <View style={styles.viewInsideTocuh}>
            <Ionicons
              name={"thumbs-up-outline"}
              size={14}
              color={"black"}
              style={styles.iconLike}
            />
            <Text style={styles.textHelpFul}>Me Ayudo ({helpful})</Text>
          </View>
        </TouchableHighlight>
      </View>
      <Dividers style={styles.subDividers} />
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flex: 0,
    paddingBottom: 15,
  },

  viewDescriptionTags: {
    flex: 0,
    paddingVertical: 10,
  },

  viewSecond: {
    flex: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingBottom: 3,
  },

  viewThrid: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    paddingBottom: 10,
  },

  username: {
    textAlign: "left",
    color: "black",
    fontSize: width * 0.03,
    fontWeight: "bold",
    alignItems: "center",
  },

  date: {
    textAlign: "right",
    opacity: 0.6,
    fontSize: width * 0.021,
    textTransform: "capitalize",
  },

  color: {
    textAlign: "left",
    opacity: 0.6,
    fontSize: width * 0.022,
    textTransform: "capitalize",
  },

  viewReview: {
    flex: 0,
    alignItems: "flex-start",
    justifyContent: "center",
    paddingBottom: 15,
  },

  textReview: {
    textAlign: "justify",
    opacity: 0.8,
    fontSize: width * 0.031,
  },

  viewImg: {
    flex: 1,
    flexDirection: "row",
    // backgroundColor: "blue",
  },

  img: {
    paddingRight: 4,
  },

  viewColumn: {
    flex: 0,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  viewRow: {
    flexDirection: "row",
    flex: 0,
    justifyContent: "space-between",
    marginTop: 2,
  },

  textDescripction: {
    opacity: 0.6,
    fontSize: width * 0.028,
    marginRight: 20,
    textTransform: "capitalize",
  },

  viewButtonHelp: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },

  textHelpFul: {
    opacity: 0.7,
    fontSize: width * 0.029,
    fontWeight: "300",
  },

  viewInsideTocuh: {
    flex: 0,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  iconLike: {
    marginRight: 3,
  },

  touchableHelp: {
    flex: 0,
    flexDirection: "row",
    alignItems: "center",
  },

  subDividers: {
    height: height * 0.004,
  },
});

export default Review;
