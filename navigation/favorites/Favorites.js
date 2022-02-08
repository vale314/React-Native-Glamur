import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Favorites, {
  screenOptions as screenOptionsFavorites,
} from "../../screens/users/Favorites";

const FavoritesStackNavigator = createNativeStackNavigator();

export const FavoritesNavigator = () => {
  return (
    <FavoritesStackNavigator.Navigator>
      <FavoritesStackNavigator.Screen
        name="FavoritesOverview"
        component={Favorites}
        options={screenOptionsFavorites}
      />
    </FavoritesStackNavigator.Navigator>
  );
};
