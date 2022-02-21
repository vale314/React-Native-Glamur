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

const Guarantee = (props) => {
  const { title } = props;

  const onPress = () => {
    console.log("Guarantee");
  };

  return (
    <View style={styles.viewMain}>
      <TouchableHighlight onPress={(e) => onPress(e)} underlayColor="#dadada">
        <View>
          <View style={styles.viewRowFisrt}>
            <Ionicons name="checkbox-outline" size={20} color="green" />

            <Text style={styles.textShipping}>
              Garantias De Compra{" "}
              <Ionicons
                name="chevron-forward-outline"
                size={14}
                color="black"
              />
            </Text>
          </View>
          <View style={styles.viewRow}>
            <Ionicons name="ellipse-outline" size={18} color="transparent" />
            <View style={styles.viewColumn}>
              <Text style={styles.textShippingItem}>
                <Ionicons name="ellipse" size={8} color="green" /> Pago Seguro
              </Text>
              <Text style={styles.textShippingItem}>
                <Ionicons name="ellipse" size={8} color="green" /> Servicio Al
                Cliente
              </Text>
            </View>
            <View style={styles.viewColumn}>
              <Text style={styles.textShippingItem}>
                <Ionicons name="ellipse" size={8} color="green" /> Logistica
                Segura
              </Text>
              <Text style={styles.textShippingItem}>
                <Ionicons name="ellipse" size={8} color="green" /> Protección de
                privacidad
              </Text>
            </View>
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
    marginTop: 5,
  },

  viewRowFisrt: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginTop: 10,
  },

  viewRow: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginTop: 3,
  },

  textShipping: {
    opacity: 1,
    fontSize: width * 0.033,
    textTransform: "capitalize",
    marginLeft: 5,
  },

  textShippingItem: {
    opacity: 1,
    fontSize: width * 0.029,
    marginLeft: 5,
    alignItems: "center",
  },

  title: {
    textTransform: "capitalize",
    // fontWeight: "bold",
    fontSize: width * 0.035,
  },

  estimatedDelivered: {
    marginTop: 0,
  },

  viewColumn: {
    flex: 0,
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginTop: 0,
    marginLeft: 4,
  },
});

export default Guarantee;
