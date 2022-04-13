import React, { useEffect, useState } from "react";
import { Dimensions } from "react-native";
import concarUrl from "../../../../utils/concatUrl";
import { fetchJson } from "../../../../utils/fetchApi";
import ImagesCaruselMain from "../../../UI/ImagesCaruselMain";

// const imagesArray = [
//   {
//     title: "",
//     img: "https://i.imgur.com/Quzh9te.png",
//     type: "product",
//     store: false,
//     query: "",
//     id: "1",
//   },
//   {
//     title: "Oferta Al 50%",
//     img: "http://192.168.1.98:3000/public/img/banner/banner-8a62ff09.jpg",
//     type: "list",
//     store: false,
//     query: "offer50",
//     id: "2",
//   },
//   {
//     title: "Nike",
//     img: "https://cdn.dribbble.com/users/3281732/screenshots/13130602/media/592ccac0a949b39f058a297fd1faa38e.jpg?compress=1&resize=1200x1200",
//     type: "list",
//     store: true,
//     query: "nike",
//     id: "3",
//   },
//   {
//     title: "Faldas",
//     img: "https://cdn.dribbble.com/users/3281732/screenshots/9165292/media/ccbfbce040e1941972dbc6a378c35e98.jpg?compress=1&resize=1200x1200",
//     type: "list",
//     store: false,
//     query: "faldas",
//     id: "4",
//   },
//   {
//     title: "",
//     img: "https://cdn.dribbble.com/users/3281732/screenshots/11205211/media/44c854b0a6e381340fbefe276e03e8e4.jpg?compress=1&resize=1200x1200",
//     type: "product",
//     store: false,
//     query: "",
//     id: "5",
//   },
//   {
//     title: "",
//     img: "https://cdn.dribbble.com/users/3281732/screenshots/7003560/media/48d5ac3503d204751a2890ba82cc42ad.jpg?compress=1&resize=1200x1200",
//     type: "product",
//     store: false,
//     query: "",
//     id: "6",
//   },
//   {
//     title: "",
//     img: "https://cdn.dribbble.com/users/3281732/screenshots/6727912/samji_illustrator.jpeg?compress=1&resize=1200x1200",
//     type: "product",
//     store: false,
//     query: "",
//     id: "7",
//   },
//   {
//     title: "",
//     img: "https://cdn.dribbble.com/users/3281732/screenshots/13661330/media/1d9d3cd01504fa3f5ae5016e5ec3a313.jpg?compress=1&resize=1200x1200",
//     type: "product",
//     store: false,
//     query: "",
//     id: "8",
//   },
// ];

const { width } = Dimensions.get("screen");

const ImagesCarousel = (props) => {
  const { navigation } = props;

  const [imgArray, setImgArray] = useState([]);

  useEffect(() => {
    fetchJson("/api/banner?pageBanner=women&componentBanner=carousel", "GET")
      .then((res) => {
        let updateArr = concarUrl(res.result);
        setImgArray(updateArr);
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
        query: item.query,
      });
    } else
      navigation.navigate("ProductNavigator", {
        productId: item.query,
      });
  };

  return (
    <ImagesCaruselMain
      data={imgArray}
      onPress={onPress}
      width={width}
      height={width * 0.9}
    />
  );
};

export default ImagesCarousel;
