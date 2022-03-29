import React, { useEffect, useState } from "react";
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
  const [hiddenTitle, setHiddenTitle] = useState(false);

  useEffect(() => {
    let hidden = false;
    hidden = title == undefined ? true : false;
    setHiddenTitle(hidden);
  }, []);

  return (
    <View style={subCategoriesView}>
      <Text
        style={[
          titleSubCategoria,
          hiddenTitle ? { display: "none" } : { display: "flex" },
        ]}
      >
        {title}
      </Text>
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
            onPress={(e)=>onPress(e, item)}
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
