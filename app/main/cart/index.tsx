import { StyleSheet, Text, View } from "react-native";
import React from "react";

const cart = [];
const CartsPage = () => {
  if ((cart.length = 0)) {
    return (
      <View>
        <Text>Empity Cart</Text>
      </View>
    );
  }
  return (
    <View>
      <Text>CartsPage</Text>
    </View>
  );
};

export default CartsPage;

const styles = StyleSheet.create({});
