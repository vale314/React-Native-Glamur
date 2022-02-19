import React from "react";
import { FlatList, Dimensions } from "react-native";
import BannerImgText from "../UI/BannerImgText";
import CardImg from "../UI/CardImg";

import ImageBanner from "../UI/ImageBanner";

const data = [
  {
    title: "",
    img: "https://i.imgur.com/Quzh9te.png",
    id: "1",
  },
  {
    title: "",
    img: "https://cdn.dribbble.com/users/3281732/screenshots/11192830/media/7690704fa8f0566d572a085637dd1eee.jpg?compress=1&resize=1200x1200",
    id: "2",
  },
  {
    title: "",
    img: "https://cdn.dribbble.com/users/3281732/screenshots/13130602/media/592ccac0a949b39f058a297fd1faa38e.jpg?compress=1&resize=1200x1200",
    id: "3",
  },
  {
    title: "",
    img: "https://cdn.dribbble.com/users/3281732/screenshots/9165292/media/ccbfbce040e1941972dbc6a378c35e98.jpg?compress=1&resize=1200x1200",
    id: "4",
  },
  {
    title: "",
    img: "https://cdn.dribbble.com/users/3281732/screenshots/11205211/media/44c854b0a6e381340fbefe276e03e8e4.jpg?compress=1&resize=1200x1200",
    id: "5",
  },
  {
    title: "",
    img: "https://cdn.dribbble.com/users/3281732/screenshots/7003560/media/48d5ac3503d204751a2890ba82cc42ad.jpg?compress=1&resize=1200x1200",
    id: "6",
  },
  {
    title: "",
    img: "https://cdn.dribbble.com/users/3281732/screenshots/6727912/samji_illustrator.jpeg?compress=1&resize=1200x1200",
    id: "7",
  },
  {
    title: "",
    img: "https://cdn.dribbble.com/users/3281732/screenshots/13661330/media/1d9d3cd01504fa3f5ae5016e5ec3a313.jpg?compress=1&resize=1200x1200",
    id: "8",
  },
];

const { width } = Dimensions.get("screen");

const Home = (props) => {
  const { navigation } = props;

  const onPress = (e, id) => {
    navigation.navigate("ProductNavigator", { productId: id });
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(_, i) => {
        i.toString();
      }}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <BannerImgText
          srcImage={item.img}
          width={width}
          height={width * 0.9}
          resizeMode={"cover"}
          id={item.id}
          onPress={onPress}
        />
      )}
    />
  );
};

export default Home;
