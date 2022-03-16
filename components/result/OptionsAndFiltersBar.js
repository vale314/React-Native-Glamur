import React, { useState } from "react";
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { HeaderButtons, Item } from "react-navigation-header-buttons";

import HeaderButton from "../../components/UI/HeaderButton";
import Dividers from "../../components/UI/Dividers";

const { width, height } = Dimensions.get("screen");

// No usado
const OptionsAndFiltersBar = () => {
  const [optionOpen, setOptionOpen] = useState(0);

  const onPress = (itemN) => {
    if (optionOpen != itemN) setOptionOpen(itemN);
    else setOptionOpen(0);
  };

  return (
    <View style={{ flex: 0.05 }}>
      <View style={styles.viewMain}>
        <View style={styles.viewRowFirst}>
          <View style={styles.viewRowOption}>
            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(1)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Ordenar{" "}
                <Ionicons
                  name={"chevron-down-outline"}
                  size={12}
                  color={"black"}
                />
              </Text>
            </TouchableHighlight>

            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(2)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Estilo{" "}
                <Ionicons
                  name={"chevron-down-outline"}
                  size={12}
                  color={"black"}
                />
              </Text>
            </TouchableHighlight>

            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(3)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Material{" "}
                <Ionicons
                  name={"chevron-down-outline"}
                  size={12}
                  color={"black"}
                />
              </Text>
            </TouchableHighlight>
          </View>

          <View style={styles.viewRowFilters}>
            <TouchableHighlight
              style={styles.touchableButton}
              onPress={() => onPress(4)}
              underlayColor="#fff"
            >
              <Text style={styles.text}>
                Filtro{" "}
                <Ionicons name={"funnel-outline"} size={12} color={"black"} />
              </Text>
            </TouchableHighlight>
          </View>
        </View>
      </View>

      {optionOpen == 1 ? (
        <View style={styles.viewOrdenar}>
          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Recomendados</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Mas Popular</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Nuevos productos</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Precio Mas bajo</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Precio mas alto</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Top Mejores Reseñas</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />
        </View>
      ) : (
        <View></View>
      )}

      {optionOpen == 2 ? (
        <View style={styles.viewOrdenar}>
          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Sexy</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Casual</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Formal</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />
        </View>
      ) : (
        <View></View>
      )}

      {optionOpen == 3 ? (
        <View style={styles.viewOrdenar}>
          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Algodon</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Polyester</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Algodon/Polyester</Text>
          </TouchableHighlight>

          <Dividers style={styles.subDividers1} />

          <TouchableHighlight
            // onPress={onPressSearch}
            style={styles.touchableOptions}
            underlayColor="#fff"
          >
            <Text style={styles.textOptions}>Ecologico</Text>
          </TouchableHighlight>
          <Dividers style={styles.subDividers1} />
        </View>
      ) : (
        <View></View>
      )}
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    headerShown: true,
    headerTitle: "ResultOverview",
    headerTitleAlign: "center",

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Back"
          iconName={"chevron-back-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Home");
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Search"
          iconName={"ios-search"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
        <Item
          title="Search"
          iconName={"cart-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

const styles = StyleSheet.create({
  textOptions: {
    fontSize: width * 0.041,
    fontWeight: "700",
    opacity: 0.55,
    textTransform: "capitalize",
  },

  subDividers1: {
    height: height * 0.003,
    marginHorizontal: height * 0.01,
  },

  touchableOptions: {
    paddingVertical: height * 0.008,
    paddingLeft: height * 0.02,
  },

  viewOrdenar: {
    marginTop: height * 0.045,
    position: "absolute",
    zIndex: 999,
    backgroundColor: "#fefefe",
    flex: 1,
    width: width,
  },

  viewMain: {
    flex: 1,
    backgroundColor: "white",
  },

  viewRowOption: {
    flex: 0.8,
    flexDirection: "row",
    justifyContent: "space-around",
  },

  viewRowFirst: {
    flex: 1,
    flexDirection: "row",
    paddingVertical: height * 0.008,
  },

  viewRowFilters: {
    flex: 0.2,
    flexDirection: "row",
    justifyContent: "center",
  },

  touchableButton: {
    flex: 0,
  },

  text: {
    fontSize: width * 0.037,
    textTransform: "capitalize",
    fontWeight: "500",
    opacity: 0.6,
  },
});

export default OptionsAndFiltersBar;
