import React, { useEffect, useState } from "react";
import { FlatList, Dimensions, View, TouchableHighlight, StyleSheet, Text } from "react-native";
import concarUrl from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";
import FlatListBannersHorizontal from "../../../UI/FlatListBannersHorizontal";

const { width } = Dimensions.get("screen");

const initialState1 = [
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

const initialState2 = [
  {
    id: 1,
    img: "https://i.imgur.com/8K1RTZ0.png",
  },
  {
    id: 2,
    img: "https://i.imgur.com/J0zvGTJ.png",
  },
];

const GlamurCampaingsBanners = (props) => {
  const { navigation } = props;
  const [dataCampaingProducts, setdataCampaingProducts] = useState([]);
  const [dataCampaingProducts2, setdataCampaingProducts2] = useState([]);

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=women&componentBanner=list-1", "GET")
      .then((res) => {
        if (res.result.length > 0) {
          let updateArr = concarUrl(res.result);

          setdataCampaingProducts(updateArr);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=women&componentBanner=list-2", "GET")
      .then((res) => {
        if (res.result.length > 0) {
          let updateArr = concarUrl(res.result);

          setdataCampaingProducts2(updateArr);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPress = (e, item) => {
    if (item.type == "list") {
      navigation.navigate("ResultNavigator", {
        title: item.title,
        store: item.store,
        query: `${item.query}`,
      });
    }
    if (item.type == "product") {
      navigation.navigate("ProductNavigator", {
        productId: item.query,
      });
    }
  };

  const onPressBanners = () => {
    console.log("Glamur");
  };

  if (dataCampaingProducts.length < 1) return <View></View>;

  return (
    <View>
      <TouchableHighlight style={styles.touchable} onPress={(e) => onPressBanners(e)} underlayColor="#fff">
        <Text style={styles.titleCampaings}>#GlamurCampaings</Text>
      </TouchableHighlight>

      <FlatListBannersHorizontal
        data={dataCampaingProducts}
        titleSubCategoria={styles.titleSubCategoria}
        bannerOffers={styles.bannerOffers}
        resizeMode={"cover"}
        onPressBanner={onPress}
        width={width}
        height={width * 0.4}
      />

      <View style={styles.viewSecond}>
        <FlatListBannersHorizontal
          data={dataCampaingProducts2}
          titleSubCategoria={styles.titleSubCategoria}
          resizeMode={"cover"}
          onPressBanner={onPress}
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
