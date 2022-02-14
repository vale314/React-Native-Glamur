import React from "react";
import { StyleSheet, Dimensions } from "react-native";

import FlashListProducts from "../UI/FlashListProducts";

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
  {
    id: 3,
    img: "https://i.imgur.com/Vswe4c2.jpg",
    price: "240.08",
    priceOld: "370.00",
  },
  {
    id: 4,
    img: "https://i.imgur.com/eArIOli.jpg",
    price: "390.08",
    priceOld: "470.00",
  },
  {
    id: 5,
    img: "https://i.imgur.com/TLkDsXz.jpg",
    price: "40.08",
    priceOld: "70.00",
  },
  {
    id: 6,
    img: "https://i.imgur.com/0ElsAaE.jpg",
    price: "223.08",
    priceOld: "240.00",
  },
  {
    id: 7,
    img: "https://i.imgur.com/heiwNWd.jpg",
    price: "530.08",
    priceOld: "790.00",
  },
  {
    id: 8,
    img: "https://i.imgur.com/YHiScQZ.jpg",
    price: "440.08",
    priceOld: "970.00",
  },
];

const FlashListProductsHome = () => {
  const onPress = (e, id) => {
    console.log(id);
  };

  const onPressMore = () => {
    console.log("onPressMore");
  };

  return (
    <FlashListProducts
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
    flex: 1,
    marginBottom: 25,
    backgroundColor: "pink",
    paddingLeft: 10,
    paddingBottom: 15,
  },

  viewTitleFlah: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",

    flex: 1,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 17,
    paddingBottom: 10,
  },

  titleFlash: {
    textAlign: "left",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },

  rowProductFlash: {
    flex: 1,
    flexDirection: "row",
  },

  productFlashMore: {
    height: height * 0.19,
    width: width * 0.3,
    backgroundColor: "#fdfcfc",
    marginLeft: 10,
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    marginRight: 10,
  },

  productFlashTitleMore: {
    textAlign: "center",
    fontWeight: "bold",
    color: "black",
    opacity: 0.8,
    fontSize: width * 0.036,
  },

  productFlash: {
    height: height * 0.19,
    width: width * 0.3,
    backgroundColor: "white",
    marginLeft: 10,
  },

  productFlashPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
    color: "#f26c11",
    fontSize: width * 0.036,
  },

  productFlashNoPrice: {
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "400",
    fontSize: width * 0.03,
    color: "black",
    opacity: 0.5,
    textDecorationLine: "line-through",
  },
});

export default FlashListProductsHome;
