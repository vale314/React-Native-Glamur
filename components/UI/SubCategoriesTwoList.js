import React, { useEffect, useState } from "react";
import { StyleSheet, View, Dimensions } from "react-native";

import Subcategories from "./Subcategories";

const { width } = Dimensions.get("screen");

const SubCategoriesTwoList = (props) => {
  const [firstHalf, setFirstHalf] = useState({});
  const [secondHalf, setSecondHalf] = useState({});

  const { data, height, width, onPress, title } = props;

  useEffect(() => {
    const half = Math.ceil(data.length / 2);

    setFirstHalf(data.slice(0, half));
    setSecondHalf(data.slice(-half));
  }, []);

  return (
    <View style={styles.subCategoriesView}>
      <Subcategories
        data={firstHalf}
        titleSubCategoria={styles.titleSubCategoria}
        flatListSubCategories={styles.flatListSubCategories}
        resizeMode={"cover"}
        height={height}
        title={title}
        width={width}
        onPress={onPress}
      />

      <Subcategories
        data={secondHalf}
        flatListSubCategories={styles.flatListSubCategories}
        resizeMode={"cover"}
        height={height}
        width={width}
        onPress={onPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  subCategoriesView: {
    marginTop: 5,
    marginBottom: 15,
    marginLeft: 15,
  },

  titleSubCategoria: {
    textAlign: "center",
    fontSize: width * 0.03,
    fontWeight: "bold",
    marginBottom: 5,
  },

  flatListSubCategories: {
    marginBottom: 0,
  },
});

export default SubCategoriesTwoList;
