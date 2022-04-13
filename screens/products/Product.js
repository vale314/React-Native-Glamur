import React, { useEffect, useState } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { useDispatch } from "react-redux";

import ImagesCarouselProducts from "../../components/products/ImagesCarousel";
import Title from "../../components/products/Title";
import Price from "../../components/products/Price";
import Size from "../../components/products/Size";
import Dividers from "../../components/UI/Dividers";
import ShippingInfo from "../../components/products/ShippingInfo";
import PolicyReturns from "../../components/products/PolicyReturns";
import Guarantee from "../../components/products/Guarantee";
import Description from "../../components/products/Description";
import SizeGuide from "../../components/products/SizeGuide";
import ExampleModel from "../../components/products/ExampleModel";
import Reviews from "../../components/products/Reviews";
import HeaderReviews from "../../components/products/HeaderReviews";
import Banner from "../../components/products/Banner";
import RecommendProductsProduct from "../../components/products/RecommendProductsProduct";
import FloatButton from "../../components/products/FloatButton";

import * as navigationAction from "../../store/actions/navigation";
import { fetchJson } from "../../utils/fetchApi";
import Loading from "../../components/utils/Loading";

import * as productActions from "../../store/actions/product";

const { width, height } = Dimensions.get("screen");

const HeaderComponent = (props) => {
  const { params } = props.route;

  const [currentSize, setCurrentSize] = useState("");
  const [productId, setProductId] = useState(undefined);
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);

  const onPressSizes = (size) => {
    setCurrentSize(size);
  };

  const dispatch = useDispatch();

  const getData = () => {
    fetchJson(`/api/product?ProductId=${productId}`, "GET")
      .then((res) => {
        const { result } = res;

        if (result.length > 0) {
          let action = productActions.categorie_add(result[0].fkCategorie);
          dispatch(action);
          setProduct(result[0]);
        } else setProduct({});

        setLoading(false);
      })
      .catch((e) => {
        console.log(e);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (!productId) return;
    getData();
  }, [productId]);

  useEffect(() => {
    //if params doest exist return 404
    if (params == undefined || !params.hasOwnProperty("productId")) {
      props.navigation.navigate("Product404Navigator");
      return null;
    }

    setProductId(params.productId);
  }, []);

  if (loading) return <Loading />;

  if (Object.keys(product).length === 0 && product.constructor === Object && productId != undefined) {
    props.navigation.navigate("Product404Navigator");
    return null;
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.viewImagesCarouselProducts}>
        <ImagesCarouselProducts imgArray={product.imgArray} {...props} />
      </View>
      <View style={styles.viewTitle}>
        <Title title={product.title} />
        <Price
          price={product.price}
          currency={product.currency}
          numStars={product.numStars}
          numComments={product.numComments}
        />
        <Size onPressSizes={onPressSizes} currentSize={currentSize} sizes={product.sizes} />
      </View>
      <FloatButton phone={product.phone} title={product.title} currentSize={currentSize} id={product.id} />
      <Dividers />
      <View style={styles.viewTitle}>
        <ShippingInfo daysToDelivery={product.daysToDelivery} />
      </View>

      <Dividers style={styles.subDividers1} />
      <View style={styles.viewTitle}>
        <PolicyReturns />
      </View>

      <Dividers style={styles.subDividers1} />
      <View style={styles.viewTitle}>
        <Guarantee />
      </View>

      <Dividers style={styles.subDividers1} />
      <View style={styles.viewTitle}>
        <Description tags={product.tags} />
      </View>

      <Dividers style={styles.subDividers1} />
      <View style={styles.viewTitle}>
        <SizeGuide />
      </View>

      <Dividers style={styles.subDividers1} />
      <View style={styles.viewTitle}>
        <ExampleModel model={product.model} />
      </View>

      <Dividers />
      <View style={styles.viewTitle}>
        <HeaderReviews numReviews={product.numReviews} {...props} />
      </View>

      <Dividers style={styles.subDividers1} />
      <View style={styles.viewTitle}>
        <Reviews
          reviews={Array.isArray(product.reviews) ? product.reviews.slice(0, 3) : []}
          {...props}
          showMore={true}
        />
      </View>

      <Dividers style={styles.subDividers2} />
      <View style={styles.viewTitle}>
        <Banner
          srcImage={product.banner ? product.banner.srcImg : null}
          codeBanner={product.banner ? product.banner.codeBanner : ""}
        />
      </View>

      <Dividers style={styles.subDividers2} />
      <View style={styles.viewTitle}></View>
    </View>
  );
};

const Product = (props) => {
  const [scrollY, setScrollY] = useState(0);

  const dispatch = useDispatch();

  useEffect(() => {
    if (scrollY > 450) dispatch(navigationAction.show_header());
    else dispatch(navigationAction.unshow_header());
  }, [scrollY]);

  return (
    <View style={styles.view}>
      <RecommendProductsProduct headerComponent={<HeaderComponent {...props} />} {...props} setScrollY={setScrollY} />
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flex: 1,
  },

  viewImagesCarouselProducts: {
    flex: 0,
    flexDirection: "row",
    // backgroundColor: "green",
  },

  viewTitle: {
    marginHorizontal: 12,
    paddingBottom: height * 0.011,
  },

  subDividers1: {
    height: height * 0.003,
  },

  subDividers2: {
    height: height * 0.021,
  },
});

export default Product;
