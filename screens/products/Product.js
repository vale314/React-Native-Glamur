import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { useDispatch } from "react-redux";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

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

const { width, height } = Dimensions.get("screen");

const product = {
  title: "Glammur self tie backless frill cami dress",
  id: 1,
  img: "https://i.imgur.com/Quzh9te.png",
  price: 396.0,
  currency: "$MXN",
  sizes: ["XS", "S", "M", "L"],
  tags: ["#rayon", "#regular fit", "#flouce"],
  daysToDelivery: 5,
  imgArray: [
    "https://i.imgur.com/1h0zvIR.jpg",
    "https://i.imgur.com/5y4ZTQo.jpg",
    "https://i.imgur.com/mdISzri.jpg",
    "https://i.imgur.com/xvMffB2.jpg",
    "https://i.imgur.com/QmtoAWp.jpg",
  ],
  numStars: 5,
  numComments: 728,
  model: {
    id: 1,
    image: "https://i.imgur.com/hvPWzp4.jpg",
    height: 170,
    waist: 62,
    bust: 81,
    hips: 91,
    size: "XS",
  },
  numReviews: 739,
  banner: {
    srcImage: "https://i.imgur.com/8Ww2tGM.png",
    codeBanner: "women22",
  },
  reviews: [
    {
      imgArray: [
        "https://i.imgur.com/v8iOidg.jpg",
        "https://i.imgur.com/v8iOidg.jpg",
      ],
      username: "Gise",
      numStars: 5,
      date: "24/02/2022",
      color: "Azul",
      size: "M",
      review:
        "Muy buena la prenda, me ha gustado bastante la verdad es que tiene mas caldiad de lo que yo me esperaba, la pedi en color azul y cabe señalar que fue lo maximo",
      trueZise: true,
      waist: 71,
      bust: 28,
      hips: 82,
      weight: 59,
      height: 171,
      uofl: "cm",
      uofm: "kg",
      helpful: 504,
      id: 0,
    },
    {
      imgArray: [
        "https://i.imgur.com/v8iOidg.jpg",
        "https://i.imgur.com/v8iOidg.jpg",
      ],
      username: "Daniela",
      numStars: 4,
      date: "21/02/2022",
      color: "Rojo",
      size: "S",
      review: "Muy buena la prenda, me ha gustado bastante la verdad",
      trueZise: false,
      waist: 21,
      bust: 32,
      hips: 82,
      weight: 59,
      height: 171,
      uofl: "cm",
      uofm: "kg",
      helpful: 12,
      id: 1,
    },

    {
      imgArray: [
        "https://i.imgur.com/v8iOidg.jpg",
        "https://i.imgur.com/v8iOidg.jpg",
      ],
      username: "Corin",
      numStars: 5,
      date: "7/02/2022",
      color: "Verde",
      size: "M",
      review:
        "Muy buena la prenda, me ha gustado bastante la verdad, me quedo super bien",
      trueZise: true,
      waist: 80,
      bust: 54,
      hips: 82,
      weight: 59,
      height: 171,
      uofl: "cm",
      uofm: "kg",
      helpful: 3,
      id: 2,
    },
  ],
};

const Product = (props) => {
  const { params } = props.route;
  const scroll = useRef(null);

  const [currentSize, setCurrentSize] = useState("");
  const [scrollY, setScrollY] = useState(0);

  const dispatch = useDispatch();

  useEffect(() => {
    if (scrollY > 450) dispatch(navigationAction.show_header());
    else dispatch(navigationAction.unshow_header());
  }, [scrollY]);

  const onPressSizes = (size) => {
    setCurrentSize(size);
  };

  useEffect(() => {
    // console.log("Producto: " + params.productId);

    //if params doest exist return 404
    if (params == undefined || !params.hasOwnProperty("productId")) {
      props.navigation.navigate("Product404Navigator");
      return null;
    }
  }, []);

  return (
    <View style={styles.view}>
      <ScrollView
        ref={scroll}
        scrollEventThrottle={16}
        onScroll={(event) => setScrollY(event.nativeEvent.contentOffset.y)}
      >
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
          <Size
            onPressSizes={onPressSizes}
            currentSize={currentSize}
            sizes={product.sizes}
          />
        </View>
        <FloatButton id={product.id} />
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
          <HeaderReviews numReviews={product.numReviews} />
        </View>

        <Dividers style={styles.subDividers1} />
        <View style={styles.viewTitle}>
          <Reviews reviews={product.reviews} {...props} showMore={true} />
        </View>

        <Dividers style={styles.subDividers2} />
        <View style={styles.viewTitle}>
          <Banner
            srcImage={product.banner.srcImage}
            codeBanner={product.banner.codeBanner}
          />
        </View>

        <Dividers style={styles.subDividers2} />
        <View style={styles.viewTitle}>
          <RecommendProductsProduct tags={product.tags} />
        </View>
      </ScrollView>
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

export const screenOptions = (navData) => {
  return {
    title: "Info",
    headerShown: true,
    headerTitleAlign: "center",

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Back"
          iconName={"chevron-back-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            navData.navigation.goBack();
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton} left={true}>
        <Item
          title="Search"
          iconName={"cart-outline"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            // navData.navigation.navigate("Search");
          }}
        />
        <Item
          title="Search"
          iconName={"ellipsis-horizontal-sharp"}
          buttonStyle={{ color: "black" }}
          onPress={() => {
            // navData.navigation.navigate("Search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default Product;
