import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Product, {
  screenOptions as screenOptionsProduct,
} from "../../screens/products/Product";
import ProductImagesCarousel, {
  screenOptions as screenOptionsProductImagesCarousel,
} from "../../screens/products/ProductImagesCarousel";
import ProductHeaderNavigator, {
  screenOptions as screenOptionsProductHeaderNavigator,
} from "./ProductHeaderNavigator";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

const ProductStackNavigator = createNativeStackNavigator();

const ProductNavigator = (props) => {
  return (
    <ProductStackNavigator.Navigator
      defaultScreenOptions={"ProductScreenNavigator"}
    >
      <ProductStackNavigator.Screen
        name="ProductScreenNavigator"
        component={ProductHeaderNavigator}
        options={screenOptionsProductHeaderNavigator}
        initialParams={{
          productId: props.route.params ? props.route.params.productId : 0,
        }}
      />
      <ProductStackNavigator.Screen
        name="ProductImagesFullNavigator"
        component={ProductImagesCarousel}
        options={{ headerShown: false }}
      />
    </ProductStackNavigator.Navigator>
  );
};

export const screenOptions = (navData) => {
  return {
    headerBackTitleVisible: false,
    headerTitle: "ProductImagesCarosules",
    headerTitleAlign: "center",
    headerShown: true,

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

export default ProductNavigator;
