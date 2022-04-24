import React, { useEffect, useState } from "react";
import { StyleSheet, Dimensions } from "react-native";
import { fetchJson } from "../../../../utils/fetchApi";

import FlashListProductsUi from "../../../UI/FlashListProducts";

const { width, height } = Dimensions.get("screen");

const dataFlashProducts = [
  {
    id: 1,
    img: "https://i.imgur.com/lpsLZME.png",
    price: "140.08",
    priceOld: "170.00",
  },
  {
    id: 2,
    img: "https://i.imgur.com/YWdCM1x.png",
    price: "230.08",
    priceOld: "290.00",
  },
];

const FlashListProducts = (props) => {
  const { navigation } = props;
  const [dataFlashProducts, setdataFlashProducts] = useState([]);

  useEffect(() => {
    fetchJson("/api/search?pageCategorie=curvy", "GET")
      .then(async (res) => {
        const { result } = res;
        if (result.length > 0) {
          let ansSearch = await Promise.all(
            result.map((item) => {
              const res = {
                ...item,
                priceOld: item.price + item.price * 0.2,
              };

              return res;
            })
          );
          setdataFlashProducts(ansSearch);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const onPressMore = (e) => {
    navigation.navigate("ResultNavigator", {
      title: "",
      store: 0,
      query: ``,
    });
  };

  const onPress = (e, item) => {
    navigation.navigate("ProductNavigator", {
      productId: item,
    });
  };

  return (
    <FlashListProductsUi
      productsFlash={styles.productsFlash}
      viewTitleFlah={styles.viewTitleFlah}
      titleFlash={styles.titleFlash}
      rowProductFlash={styles.rowProductFlash}
      productFlashMore={styles.productFlashMore}
      productFlashTitleMore={styles.productFlashTitleMore}
      productFlash={styles.productFlash}
      productFlashPrice={styles.productFlashPrice}
      productFlashNoPrice={styles.productFlashNoPrice}
      data={dataFlashProducts}
      width={width * 0.3}
      height={height * 0.14}
      titleMain={"Ofertas Limitadas"}
      subTitle={"Termina:"}
      titleMore={"Ver Mas >"}
      resizeMode={"cover"}
      currency={"$MXN"}
      onPress={onPress}
      onPressMore={onPressMore}
    />
  );
};

const styles = StyleSheet.create({
  productsFlash: {
    backgroundColor: "white",
  },

  viewTitleFlah: {},

  titleFlash: {
    fontSize: width * 0.03,
  },

  rowProductFlash: {},

  productFlashMore: {
    height: height * 0.19,
    width: width * 0.3,
    backgroundColor: "#fdfcfc",
  },

  productFlashTitleMore: {
    color: "black",
    opacity: 0.8,
    fontSize: width * 0.036,
  },

  productFlash: {
    height: height * 0.19,
    width: width * 0.3,
    backgroundColor: "white",
  },

  productFlashPrice: {
    color: "#f26c11",
    fontSize: width * 0.036,
  },

  productFlashNoPrice: {
    fontSize: width * 0.03,
    color: "black",
  },
});

export default FlashListProducts;
