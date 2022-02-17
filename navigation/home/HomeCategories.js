import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { Ionicons } from "@expo/vector-icons";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
import HeaderButton from "../../components/UI/HeaderButton";

import Colors from "../../constants/Colors";

import Women, {
  screenOptions as screenOptionsWomen,
} from "../../screens/home/categoriesMain/Women";
import Men, {
  screenOptions as screenOptionsMen,
} from "../../screens/home/categoriesMain/Men";
import Home, {
  screenOptions as screenOptionsHome,
} from "../../screens/home/Home";
import Curvy, {
  screenOptions as screenOptionsCurvy,
} from "../../screens/home/categoriesMain/Curvy";
import Makeup, {
  screenOptions as screenOptionsMakeup,
} from "../../screens/home/categoriesMain/Makeup";
import HomeAndPets, {
  screenOptions as screenOptionsHomeAndPets,
} from "../../screens/home/categoriesMain/HomeAndPets";

const CategoriesStackNavigator = createMaterialTopTabNavigator();

export const HomeCategoriesNavigator = ({navigation}) => {
  
  // console.log(navigation.getState())

  return (
    <CategoriesStackNavigator.Navigator
      initialRouteName={"HomeWomenOverview"}
      screenOptions={{
        tabBarActiveTintColor: "black",
        tabBarScrollEnabled: true,
        
        tabBarIndicatorStyle: { 
          backgroundColor: "black", 
          width:50,
          left: (100 - 50) / 1.3 
        },

        tabBarLabelStyle: {
          fontWeight: "400",
        },
        tabBarItemStyle: { width: 130, height:45 },
      
        tabBarContentContainerStyle: {
          backgroundColor: "transparent"
        }

      }}
    >
      <CategoriesStackNavigator.Screen
        name="HomeWomenOverview"
        component={Home}
        options={screenOptionsHome}
      />

      <CategoriesStackNavigator.Screen
        name="WomenOverview"
        component={Women}
        options={screenOptionsWomen}
      />

      <CategoriesStackNavigator.Screen
        name="CurvyOverview"
        component={Curvy}
        options={screenOptionsCurvy}
      />

      <CategoriesStackNavigator.Screen
        name="MenOverview"
        component={Men}
        options={screenOptionsMen}
      />

      <CategoriesStackNavigator.Screen
        name="MakeupOverview"
        component={Makeup}
        options={screenOptionsMakeup}
      />

      <CategoriesStackNavigator.Screen
        name="HomeAndPetsOverview"
        component={HomeAndPets}
        options={screenOptionsHomeAndPets}
      />
    </CategoriesStackNavigator.Navigator>
  );
};

export const screenOptions = (navData) => {
  return {
    // headerBackTitleVisible: false,
    // headerShown: false,
    headerTitle: "GLAMUR",
    title: "Home",
    headerTitleAlign: 'center',

    tabBarIcon: () => {
      let index = navData.navigation.getState().index
      var actual = navData.navigation.getState().routes[index].name;

      actual = actual == "HomeOverview" ? true : false;
      return(
        
        <Ionicons 
          name={actual ? "home": "home-outline"} 
          size={23} 
          color={"black"} 
          
        />
      )
  },

    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}  >
        <Item
          color="red"
          title="Menu"
          iconName={"ios-menu"}
          buttonStyle={{color:"black"}}
          onPress={() => {
            navData.navigation.toggleDrawer();
          }}
        />
      </HeaderButtons>
    ),

    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Search"
          iconName={"ios-search"}
          buttonStyle={{color:"black"}}
          onPress={() => {
            navData.navigation.navigate("Search");
            // console.log("search");
          }}
        />
      </HeaderButtons>
    ),
  };
};

export default HomeCategoriesNavigator;
