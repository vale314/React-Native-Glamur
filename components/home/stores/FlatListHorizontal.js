import React, { useState, useEffect } from "react";
import { Text, Dimensions, StyleSheet } from "react-native";
import getUrl from "../../../utils/url";
import FlatList2ColVerticalStores from "../../../components/UI/FlatList2ColVerticalStores";
import Loading from "../../utils/Loading";
import { fetchJson } from "../../../utils/fetchApi";

const { width, height } = Dimensions.get("screen");

const FlatListHorizontal = (props) => {
  const { headerComponent, navigation } = props;

  const [loading, setLoading] = useState(false);
  const [data, setDataSource] = useState([]);
  const [offset, setOffset] = useState(0);
  const [isListEnd, setIsListEnd] = useState(false);

  const onPress = (item) => {
    navigation.navigate("ResultNavigator", {
      title: item.nameStore,
      store: 1,
      query: item.query,
    });
  };

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    if (!loading && !isListEnd) {
      setLoading(true);
      if (offset < 3) {
        fetchJson(`/api/store/all?offset=${offset}`, "GET")
          .then((res) => {
            const { result } = res;

            if (result.length > 0) {
              setDataSource([...result, ...data]);
            }

            setLoading(false);
            setOffset(offset + 1);
          })
          .catch((e) => {
            console.log(e);
            setLoading(false);
          });
      } else {
        setIsListEnd(true);
        setLoading(false);
      }
    }
  };

  if (data.length < 1) return <Loading />;

  return (
    <FlatList2ColVerticalStores
      data={data}
      width={width * 0.43}
      height={height * 0.18}
      resizeMode={"cover"}
      getData={getData}
      onEndReachedThreshold={0.5}
      onPress={onPress}
      headerComponent={headerComponent}
      styleHeaderComponent={style.styleHeaderComponent}
    />
  );
};

const style = StyleSheet.create({
  styleHeaderComponent: {
    marginBottom: height * 0.01,
    marginTop: height * 0.019,
  },
});

export default FlatListHorizontal;
