import React, { useRef, useState } from "react";
import { FlatList, Dimensions } from "react-native";
import BannerImgText from "../../UI/BannerImgText";

const { width, height } = Dimensions.get("screen");

const ImagesFullCarousel = (props) => {
  const { imgArray, imgId, sentIndex } = props;
  const flatList = useRef(null);

  const handleScroll = (event) => {
    let contentOffset = event.nativeEvent.contentOffset;
    let index = Math.floor((contentOffset.x / width) * 1.2);

    sentIndex(index);
  };
  return (
    <FlatList
      data={imgArray}
      keyExtractor={(_, i) => {
        i.toString();
      }}
      ref={flatList}
      onScroll={(e) => handleScroll(e)}
      initialScrollIndex={imgId}
      onScrollToIndexFailed={(info) => {
        const wait = new Promise((resolve) => setTimeout(resolve, 500));
        wait.then(() => {
          flatList.current?.scrollToIndex({
            index: info.index,
            animated: true,
          });
        });
      }}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <BannerImgText
          srcImage={item}
          width={width}
          height={width * 1.33}
          // height={height * 0.61}
          resizeMode={"cover"}
          id={index}
          onPress={() => {}}
          underlayColor={"#000"}
        />
      )}
    />
  );
};

export default ImagesFullCarousel;
