import React from "react";
import { View, StyleSheet, Text, Dimensions, TouchableHighlight, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const ExampleModel = (props) => {
  const { model } = props;

  const onPress = () => {
    console.log("ExampleModel");
  };

  //   <View style={{ flex: 0.1 }}></View>
  //   <Image
  //     style={styles.image}
  //     source={{ uri: "https://i.imgur.com/hvPWzp4.jpg" }}
  //   />

  //   <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#fff">
  //     <View style={styles.viewTouch}>
  //       <View style={styles.viewColumn}>
  //         <View style={styles.viewRow}>
  //           <Text style={styles.textDescripction}>Guia De Tallas</Text>
  //         </View>
  //       </View>

  //       <View style={styles.viewColumn}>
  //         <View style={styles.viewRow}>
  //           <Text style={styles.textDescripction}>Guia De Tallas</Text>
  //           <Text style={styles.textDescripction}>Guia De Tallas</Text>
  //         </View>
  //       </View>
  //     </View>
  //   </TouchableHighlight>
  if (model == -1) <View></View>;

  return (
    <View style={styles.viewMain}>
      <View style={styles.viewColumnImage}>
        <Image style={styles.image} source={{ uri: model.image }} />
      </View>
      <View style={styles.viewColumn}>
        <Text style={styles.textDescripction}>Model Talla {model.size}</Text>

        <View style={styles.viewRow}>
          <Text style={styles.textDescripction}>Alto: {model.height} cm</Text>
          {model.bust == 0 ? <View></View> : <Text style={styles.textDescripction}>Busto {model.bust} cm</Text>}
        </View>

        <View style={styles.viewRow}>
          <Text style={styles.textDescripction}>Cintura: {model.waist} cm</Text>
          <Text style={styles.textDescripction}>Caderas: {model.hips} cm</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "row",
    flex: 0,
    justifyContent: "space-between",
    marginTop: 11,
  },

  viewRow: {
    flexDirection: "row",
    flex: 0,
    justifyContent: "flex-start",
    marginTop: 3,
  },

  viewColumn: {
    flex: 0.8,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
    // backgroundColor: "blue",
  },

  viewColumnImage: {
    flex: 0.2,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    // backgroundColor: "grey",
  },

  textDescripction: {
    opacity: 0.7,
    fontSize: width * 0.028,
    marginRight: 20,
    textTransform: "capitalize",
  },

  image: {
    width: 50,
    height: 50,
    borderRadius: 50 / 2,
  },
});

export default ExampleModel;
