import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableHighlight,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { Ionicons } from "@expo/vector-icons";
import Checkbox from "expo-checkbox";

import SearchBar from "../../components/search/SearchBar";
import HeaderButton from "../../components/UI/HeaderButton";
import Dividers from "../../components/UI/Dividers";

const { width, height } = Dimensions.get("screen");

const Busqueda = (props) => {
  const { navigation } = props;

  const [searchPhrase, setSearchPhrase] = useState("");
  const [clicked, setClicked] = useState(false);

  const [isBestResult, setIsBestResult] = useState(true);
  const [isMostNew, setIsMostNew] = useState(false);
  const [isStore, setIsStore] = useState(false);

  const onPress = () => {
    navigation.toggleDrawer();
  };

  const onPressSearch = () => {
    navigation.navigate("ResultNavigator", {
      title: searchPhrase,
      store: isStore ? 1 : 0,
      query: searchPhrase,
    });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.view}>
        <View style={{ flex: 0.17, justifyContent: "flex-end" }}>
          <View style={styles.viewRow}>
            <TouchableHighlight
              style={styles.icons}
              onPress={() => onPress()}
              underlayColor="#fff"
            >
              <Ionicons name={"menu-outline"} size={28} color={"black"} />
            </TouchableHighlight>
            <Text style={styles.title}>Busqueda</Text>
          </View>

          <SearchBar
            searchPhrase={searchPhrase}
            setSearchPhrase={setSearchPhrase}
            clicked={clicked}
            setClicked={setClicked}
          />
        </View>

        <View style={{ flex: 0.6, justifyContent: "flex-start" }}>
          {!searchPhrase == "" && clicked ? (
            <View>
              <Text style={styles.textSubTitle}>Ordenar O Clasificar</Text>

              <View style={styles.viewBlock}>
                <View style={styles.viewBlockRow}>
                  <Text style={styles.itemBlock}>Mejores Resultados</Text>
                  <View style={styles.viewItemCheckbox}>
                    <Checkbox
                      value={isBestResult}
                      onValueChange={setIsBestResult}
                      style={styles.checkbox}
                      color={"#5A7BEF"}
                    />
                  </View>
                </View>

                <Dividers style={styles.subDividers1} />

                <View style={styles.viewBlockRow}>
                  <Text style={styles.itemBlock}>Lo Mas Nuevo</Text>
                  <View style={styles.viewItemCheckbox}>
                    <Checkbox
                      value={isMostNew}
                      onValueChange={setIsMostNew}
                      style={styles.checkbox}
                      color={"#5A7BEF"}
                    />
                  </View>
                </View>

                <Dividers style={styles.subDividers1} />

                <View style={styles.viewBlockRow}>
                  <Text style={styles.itemBlock}>Tienda</Text>
                  <View style={styles.viewItemCheckbox}>
                    <Checkbox
                      value={isStore}
                      onValueChange={setIsStore}
                      style={styles.checkbox}
                      color={"#5A7BEF"}
                    />
                  </View>
                </View>

                <Dividers style={styles.subDividers1} />
              </View>
            </View>
          ) : (
            <Text></Text>
          )}
        </View>

        <View
          style={{
            flex: 0.23,
            justifyContent: "flex-end",
            marginBottom: height * 0.05,
          }}
        >
          {!searchPhrase == "" && clicked ? (
            <View style={styles}>
              <TouchableHighlight
                style={styles.touchableButton}
                onPress={onPressSearch}
                underlayColor="#fff"
              >
                <Text style={styles.textButton}>Mostrar Resultados</Text>
              </TouchableHighlight>
            </View>
          ) : (
            <View></View>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export const screenOptions = (navData) => {
  return {
    headerBackTitleVisible: false,
    headerShown: false,
    headerTitle: "Busqueda",
    headerTitleAlign: "center",

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Menu"
          iconName={"ios-menu"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.toggleDrawer();
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item title="Limpiar" buttonStyle={{ color: "black" }} />
      </HeaderButtons>
    ),
  };
};

const styles = StyleSheet.create({
  textButton: {
    textAlign: "center",
    color: "#fff",
    letterSpacing: width * 0.005,
    textTransform: "capitalize",
    fontSize: width * 0.04,
  },

  viewButton: {},

  touchableButton: {
    backgroundColor: "#4048EF",
    borderRadius: 10,
    paddingVertical: height * 0.018,
  },

  view: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
    marginLeft: width * 0.04,
    marginRight: width * 0.04,
  },

  subDividers1: {
    height: height * 0.004,
    marginTop: height * 0.02,
  },

  viewRow: {
    flex: 0,
    marginTop: height * 0.04,
    marginBottom: width * 0.04,
    flexDirection: "row",
    textAlign: "center",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  viewBlock: {
    marginTop: height * 0.02,
  },

  icons: {
    flex: 0.1,
  },

  title: {
    flex: 0.9,
    marginTop: 20,
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "left",
  },

  itemBlock: {
    fontSize: width * 0.037,
    fontWeight: "500",
    letterSpacing: width * 0.005,
    textTransform: "uppercase",
    marginTop: height * 0.02,
    flex: 0.7,
  },

  viewItemCheckbox: {
    alignSelf: "flex-end",
    flex: 0.3,
  },

  textSubTitle: {
    fontSize: width * 0.0333,
    fontWeight: "700",
    opacity: 0.4,
    marginTop: height * 0.02,
  },

  checkbox: {
    alignSelf: "flex-end",
    textAlign: "right",
    borderRadius: 4,
  },

  viewBlockRow: {
    flexDirection: "row",
    marginVertical: height * 0.003,
  },
});

export default Busqueda;
