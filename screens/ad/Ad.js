import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  TouchableHighlight,
} from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";
import { useDispatch } from "react-redux";

import getEnvVars from "../../environment";
import * as adActions from "../../store/actions/ad";

import HeaderButton from "../../components/UI/HeaderButton";

const { apiUrl } = getEnvVars();

const Add = () => {
  const dispatch = useDispatch();

  const [img, setImg] = useState({
    url: null,
    title: "",
    query: "",
    store: false,
  });

  const onPress = (e) => {
    if (img.url != null) {
      var action = adActions.setParams(img.title, img.query, img.store);

      dispatch(action);

      dispatch(adActions.check_add());
    }
  };

  useEffect(async () => {
    fetch(`${apiUrl}/api/ad`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((resData) => {
        if (!resData.error) {
          var aux = {
            url: apiUrl + resData.ad.url,
            title: resData.ad.title,
            query: resData.ad.query,
            store: resData.ad.store,
          };

          setImg(aux);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // "https://i.imgur.com/f6OJd7J.png"
  return (
    <TouchableHighlight
      onPress={onPress}
      underlayColor="#fff"
      style={styles.touchableHighlight}
    >
      <View style={styles.view}>
        <ImageBackground
          source={{ uri: img.url }}
          resizeMode="cover"
          style={styles.image}
        ></ImageBackground>
      </View>
    </TouchableHighlight>
  );
};

export const screenOptions = (navData) => {
  const dispatch = useDispatch();

  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "",
    headerTransparent: true,
    headerStyle: {
      backgroundColor: "transparent",
    },
    headerShadowVisible: false,

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Skip"
          buttonStyle={{ color: "black" }}
          onPress={() => {
            dispatch(adActions.check_add());
          }}
        />
      </HeaderButtons>
    ),
  };
};

const styles = StyleSheet.create({
  view: {
    flex: 1,
  },

  touchableHighlight: {
    flex: 1,
  },

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
});

export default Add;
