import React from "react";
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  TouchableHighlight,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const ExampleModel = (props) => {
  const { tags } = props;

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
  return (
    <View style={styles.viewMain}>
      <View style={styles.viewColumnImage}>
        <Image
          style={styles.image}
          source={{ uri: "https://i.imgur.com/hvPWzp4.jpg" }}
        />
      </View>
      <View style={styles.viewColumn}>
        <Text style={styles.textDescripction}>Model Talla S</Text>

        <View style={styles.viewRow}>
          <Text style={styles.textDescripction}>Alto: 170cm</Text>
          <Text style={styles.textDescripction}>Busto 81/cm</Text>
        </View>

        <View style={styles.viewRow}>
          <Text style={styles.textDescripction}>Cintura: 62cm</Text>
          <Text style={styles.textDescripction}>Caderas: 91cm</Text>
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
