import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  FlatList,
  Text,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Review from "../UI/Review";

const { width } = Dimensions.get("screen");

const Reviews = (props) => {
  const { reviews, getData, showMore, navigation } = props;

  const onPressHelpful = (e, id) => {
    console.log(id);
  };

  // useEffect(()=>{
  //   if(getData == undefined)
  //     getData
  // },[])

  const onPressImg = (e, id) => {
    // console.log(props.navigation.navigate);
    props.navigation.navigate("ProductImagesFullNavigator", {
      imgId: id,
      imgArray: reviews[id].imgArray,
    });
  };

  const onPressViewMore = () => {
    navigation.jumpTo("ReviewsOverview");
  };

  return (
    <FlatList
      data={reviews}
      keyExtractor={(_, i) => {
        _.id.toString();
      }}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <Review
          imgArray={item.imgArray}
          username={item.username}
          numStars={item.numStars}
          date={item.date}
          color={item.color}
          size={item.size}
          review={item.review}
          trueZise={item.trueZise}
          waist={item.waist}
          bust={item.bust}
          hips={item.hips}
          weight={item.weight}
          uofl={item.uofl}
          uofm={item.uofm}
          helpful={item.helpful}
          height={item.height}
          id={item.id}
          onPressHelpful={onPressHelpful}
          onPressImg={onPressImg}
          {...props}
        />
      )}
      ListFooterComponent={({ item }) =>
        showMore ? (
          <TouchableHighlight onPress={onPressViewMore} underlayColor="#fff">
            <View style={styles.viewMainFooter}>
              <Text style={styles.textVerMas}>Ver Mas</Text>
              <Ionicons
                name="chevron-forward-outline"
                size={12}
                color="black"
              />
            </View>
          </TouchableHighlight>
        ) : (
          <View></View>
        )
      }
      onEndReached={getData}
      onEndReachedThreshold={0.5}
    />
  );
};

const styles = StyleSheet.create({
  viewMainFooter: {
    flex: 0,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  textVerMas: {
    fontSize: width * 0.029,
    textTransform: "capitalize",
    fontWeight: "400",
    opacity: 0.8,
  },
});

export default Reviews;
