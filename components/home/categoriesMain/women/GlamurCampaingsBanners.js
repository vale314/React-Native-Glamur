import React from "react";
import {
  FlatList,
  Dimensions,
  View,
  TouchableHighlight,
  StyleSheet,
  Text,
} from "react-native";
import FlatListBannersHorizontal from "../../../UI/FlatListBannersHorizontal";

const { width } = Dimensions.get("screen");

const dataCampaingProducts = [
  {
    id: 1,
    img: "https://i.imgur.com/ONDsz5L.png",
  },
  {
    id: 2,
    img: "https://i.imgur.com/LPrG6zC.png",
  },
  {
    id: 3,
    img: "https://i.imgur.com/YI9o8Y9.png",
  },
  {
    id: 4,
    img: "https://i.imgur.com/y8qOhW5.png",
  },
  {
    id: 5,
    img: "https://i.imgur.com/4Nbnb7f.png",
  },
  {
    id: 6,
    img: "https://i.imgur.com/NNedysF.png",
  },
  {
    id: 7,
    img: "https://i.imgur.com/YThZM5F.png",
  },
];

const dataCampaingProducts2 = [
  {
    id: 1,
    img: "https://i.imgur.com/8K1RTZ0.png",
  },
  {
    id: 2,
    img: "https://i.imgur.com/J0zvGTJ.png",
  },
];

const GlamurCampaingsBanners = () => {
  const onPressBanner = (e, id) => {};

  const onPressTouchable = (e) => {
    console.log("Banners Campaings Products");
  };

  return (
    <View>
      <TouchableHighlight
        style={styles.touchable}
        onPress={(e) => onPressBanner(e)}
        underlayColor="#fff"
      >
        <Text style={styles.titleCampaings}>#GlamurCampaings</Text>
      </TouchableHighlight>

      <FlatListBannersHorizontal
        data={dataCampaingProducts}
        titleSubCategoria={styles.titleSubCategoria}
        bannerOffers={styles.bannerOffers}
        resizeMode={"cover"}
        onPressBanner={onPressTouchable}
        width={width}
        height={width * 0.4}
      />

      <View style={styles.viewSecond}>
        <FlatListBannersHorizontal
          data={dataCampaingProducts2}
          titleSubCategoria={styles.titleSubCategoria}
          resizeMode={"cover"}
          onPressBanner={onPressTouchable}
          width={width}
          height={width * 0.4}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  touchable: {
    marginTop: 15,
    paddingBottom: 15,
  },

  titleCampaings: {
    textAlign: "center",
    fontSize: width * 0.04,
    fontWeight: "bold",
  },

  titleSubCategoria: {
    display: "none",
  },

  viewSecond: {
    paddingTop: 15,
  },
});

export default GlamurCampaingsBanners;
