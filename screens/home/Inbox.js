import React, { useState, useEffect } from "react";
import { Button, Image, View, Dimensions } from "react-native";
import * as ImagePicker from "expo-image-picker";

import { Ionicons } from "@expo/vector-icons";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";
import { fetchJson, fetchJsonImgur, fetchJsonPy } from "../../utils/fetchApi";

const { width, height } = Dimensions.get("screen");

const Inbox = (props) => {
  const { navigation } = props;

  const [image, setImage] = useState(null);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [2, 2],
      quality: 1,
    });

    if (!result.cancelled) {
      setImage(result.uri);
    }
  };

  useEffect(async () => {
    if (image == null || image == undefined) return;

    var sendImg = new FormData();
    sendImg.append("photo", {
      uri: image,
      name: "ia.jpg",
      type: "image/jpeg",
    });

    const resultImg = await fetchJson(`/api/ia`, "POST", sendImg);

    if (resultImg.errors || resultImg.results < 2) return;

    var sendImgImgur = new FormData();
    sendImgImgur.append("image", {
      uri: resultImg.results[1],
      name: "ia.jpg",
      type: "image/jpg",
    });

    fetchJsonImgur(`https://api.imgur.com/3/image`, "POST", sendImgImgur)
      .then((res) => {
        fetchJsonPy(`http://137.184.150.122:9999/?url=${res.data.link}`, "GET")
          .then((resPred) => {
            setImage(null);
            let clases = [
              "playera",
              "jean",
              "sudadera",
              "vestido",
              "abrigo",
              "calzado",
              "playera",
              "calzado",
              "",
              "calzado",
            ];

            console.log(resPred);
            // const title = resPred.prediction != 8 ? `${resPred.clase} / ${clases[resPred.prediction]}` : `Te todo`;
            const title = resPred.prediction != 8 ? `${clases[resPred.prediction]}` : `Te todo`;

            navigation.navigate("ResultNavigator", {
              title: title,
              store: 0,
              query: clases[resPred.prediction],
            });
          })
          .catch((e) => {
            console.log(e);
          });
      })
      .catch((e) => {
        console.log(e);
      });
  }, [image]);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Image source={{ uri: image }} style={{ width: 300, height: 300 }} />
      {!image ? (
        <Button title="Seleciona una imagen" onPress={pickImage} />
      ) : (
        <Button title="Remover la imagen" style={{ marginTop: 10 }} onPress={() => setImage(null)} />
      )}
    </View>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "Busqueda con imagen",
    title: "Busqueda con i.a",
    headerTitleAlign: "center",

    tabBarIcon: () => {
      let index = navData.navigation.getState().index;
      var actual = navData.navigation.getState().routes[index].name;

      actual = actual == "InboxOverview" ? true : false;

      return <Ionicons name={actual ? "image" : "image-outline"} size={23} color={"black"} />;
    },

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
        <Item
          title="Search"
          iconName={"ios-search"}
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

export default Inbox;
