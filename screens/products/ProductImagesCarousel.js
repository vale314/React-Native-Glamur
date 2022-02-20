import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableHighlight,
  Text,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ImagesFullCarousel from "../../components/products/carousel/ImagesFullCarousel";

const { width } = Dimensions.get("screen");

const ProductImagesCarosules = (props) => {
  const { params } = props.route;
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    //if params doest exist return 404
    if (
      params == undefined ||
      !params.hasOwnProperty("imgId") ||
      !params.hasOwnProperty("imgArray")
    ) {
      props.navigation.goBack();
      return null;
    }
    setImgIndex(params.imgId);
  }, []);

  const sentIndex = (index) => {
    if (index != imgIndex) setImgIndex(index);
  };

  return (
    <View style={styles.view}>
      <TouchableHighlight
        underlayColor={"#000"}
        onPress={() => {
          props.navigation.goBack();
        }}
      >
        <View style={styles.viewIcon}>
          <Ionicons name="close-circle" size={32} color="white" />
        </View>
      </TouchableHighlight>

      <View style={styles.viewImagesFullCarousel}>
        <ImagesFullCarousel
          imgArray={params.imgArray}
          imgId={params.imgId}
          sentIndex={sentIndex}
          {...props}
        />
      </View>

      <View style={styles.viewText}>
        <Text style={styles.text}>
          {" "}
          {imgIndex + 1} / {params.imgArray.length}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flex: 1,
    backgroundColor: "black",
    textAlign: "center",
    justifyContent: "center",
  },

  viewImagesFullCarousel: {
    flex: 0,
  },

  viewIcon: {
    flex: 0,
    flexDirection: "row",
    width: width * 0.98,
    // backgroundColor: "green",
    justifyContent: "flex-end",
  },

  viewText: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "center",
    paddingTop: width * 0.05,
  },

  text: {
    color: "white",
  },
});

export default ProductImagesCarosules;
