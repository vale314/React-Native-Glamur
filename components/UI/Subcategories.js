import React from "react";
import { FlatList, View, Text } from "react-native";
import ButtonCategories from "./ButtonCategories";
import ImageBanner from "../UI/ImageBanner";

const Subcategories = ({
  data,
  subCategoriesView,
  titleSubCategoria,
  flatListSubCategories,
  resizeMode,
  height,
  title,
  width,
  onPress,
}) => {
  return (
    <View style={subCategoriesView}>
      <Text style={titleSubCategoria}>{title}</Text>
      <FlatList
        data={data}
        keyExtractor={(_, i) => {
          i.toString();
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={flatListSubCategories}
        renderItem={({ item }) => (
          <ButtonCategories
            title={item.categorie}
            id={item.id}
            active={false}
            onPress={onPress}
          >
            <ImageBanner
              source={{ uri: item.img }}
              width={width}
              height={height}
              resizeMode={resizeMode}
            />
          </ButtonCategories>
        )}
      />
    </View>
  );
};

export default Subcategories;
