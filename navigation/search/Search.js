import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Search, {
  screenOptions as screenOptionsSearch,
} from "../../screens/search/Search";

const SearchStackNavigator = createNativeStackNavigator();

export const SearchNavigator = () => {
  return (
    <SearchStackNavigator.Navigator initialRouteName={"SearchOverview"}>
      <SearchStackNavigator.Screen
        name="SearchOverview"
        component={Search}
        options={screenOptionsSearch}
      />
    </SearchStackNavigator.Navigator>
  );
};
