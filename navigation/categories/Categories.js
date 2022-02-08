import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Categories, {
  screenOptions as screenOptionsCategories,
} from "../../screens/bottomTab/Categories";

const CategoriesStackNavigator = createNativeStackNavigator();

export const CategoriesNavigator = () => {
  return (
    <CategoriesStackNavigator.Navigator initialRouteName={"CategoriesOverview"}>
      <CategoriesStackNavigator.Screen
        name="CategoriesOverview"
        component={Categories}
        options={screenOptionsCategories}
      />
    </CategoriesStackNavigator.Navigator>
  );
};
