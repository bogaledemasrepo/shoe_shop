import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";

const ShoesPage = () => {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, padding: 8 }} bounces>
        <View style={{ height: 180 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              padding: 8,
              textDecorationLine: "underline",
              color: "#777",
              margin: 0,
            }}
          >
            Recomended products
          </Text>
          <ScrollView style={{ flex: 1, height: "100%" }} horizontal>
            {[1, 2, 3, 4, 56, 7, 8, 9].map((Item) => (
              <View
                key={Item}
                style={{
                  height: "100%",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#ccc",
                  width: 120,
                  padding: 8,
                  marginHorizontal: 4,
                }}
              >
                <Text>Product 1</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            padding: 8,
            textDecorationLine: "underline",
            color: "#777",
            margin: 0,
          }}
        >
          Popular products
        </Text>
        {[1, 2, 3, 4, 56, 7, 8, 9].map((Item) => (
          <View
            key={Item}
            style={{
              height: 100,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: "#ccc",
              width: "100%",
              padding: 8,
              margin: 4,
            }}
          >
            <Text>Product 1</Text>
          </View>
        ))}
        <View style={{ height: 20 }}></View>
      </ScrollView>
    </View>
  );
};

export default ShoesPage;

const styles = StyleSheet.create({});
