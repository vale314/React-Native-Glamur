import React from "react";
import { View, Text } from "react-native";

const Inbox = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Inbox Screen</Text>
    </View>
  );
};

export const screenOptions = {
  // headerBackTitleVisible: false,
  headerShown: false,
  headerTitle: "InboxOverview",
};

export default Inbox;
