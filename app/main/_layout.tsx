import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const MainLayout = () => {
  return (
    <>
      <View
        style={{
          width: "100%",
          height: 48,
          backgroundColor: "#ccc",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            fontWeight: "900",
            fontSize: 24,
            color: "#c49107ff",
            textDecorationStyle: "solid",
            textDecorationLine: "underline",
          }}
        >
          Shoe Shop
        </Text>
      </View>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            height: 40,
          },
          tabBarShowLabel: false,
          tabBarActiveTintColor: "#415aacff",
        }}
      >
        <Tabs.Screen
          name={"index"}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="home" size={24} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="cart/index"
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="cart" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="orders/index"
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="shopping" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile/index"
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="account" size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
};

export default MainLayout;

const styles = StyleSheet.create({});
