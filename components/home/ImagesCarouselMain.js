import React from "react";
import { FlatList } from "react-native";

import ImageBanner from "../UI/ImageBanner";

const Home = ({ data, width, height }) => {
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
        <ImageBanner
          source={{ uri: item }}
          width={width}
          height={height}
          resizeMode={"cover"}
        />
      )}
    />
  );
};

export default Home;
