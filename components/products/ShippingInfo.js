import React from "react";
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  TouchableHighlight,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("screen");

const ShippingInfo = (props) => {
  const { daysToDelivery } = props;

  const onPress = () => {
    console.log("Delivery");
  };

  const actual_date = (day = 0) => {
    var today = new Date();
    today.setDate(today.getDate() + day);

    var dd = String(today.getDate()).padStart(2, "0");
    var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
    var yyyy = today.getFullYear();

    today = dd + "/" + mm + "/" + yyyy;

    return today;
  };

  return (
    <View style={styles.viewMain}>
      <Text style={styles.title}>Envío a todo mexico</Text>
      <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#dadada">
        <View>
          <View style={styles.viewTitle}>
            <Ionicons name="cube-outline" size={20} color="green" />
            <Text style={styles.textShipping}>
              Envío estandar gratis en ordenes arriba de $MXN399.00
            </Text>
          </View>
          <View style={styles.viewTitle}>
            <Ionicons name="ellipse-outline" size={18} color="transparent" />
            <Text style={styles.textShipping}>
              Entrega estimada en{" "}
              <Ionicons
                name="chevron-forward-outline"
                size={14}
                color="black"
              />
            </Text>
          </View>
          <View style={[styles.viewTitle, styles.estimatedDelivered]}>
            <Ionicons name="ellipse-outline" size={18} color="transparent" />
            <Text style={styles.textShipping}>
              {actual_date(0)} - {actual_date(daysToDelivery)}
            </Text>
          </View>
        </View>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  viewMain: {
    flexDirection: "column",
    flex: 0,
    justifyContent: "space-between",
    marginTop: 10,
  },

  viewTitle: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginTop: 10,
  },

  textShipping: {
    opacity: 1,
    fontSize: width * 0.033,
    marginLeft: 3,
  },

  title: {
    textTransform: "capitalize",
    fontWeight: "bold",
    fontSize: width * 0.039,
  },

  estimatedDelivered: {
    marginTop: 0,
  },
});

export default ShippingInfo;
