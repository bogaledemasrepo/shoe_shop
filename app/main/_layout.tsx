import { StyleSheet} from "react-native";
import React, { useEffect } from "react";
import { router, Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useAuth } from "@/hooks/useAuth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CartProvider } from "@/hooks/useCart";


const MainLayout = () => {
  const { user } = useAuth();
  
    
  useEffect(() => {
    if (user==null) {
      router.replace('/auth/signIn');
    }
  }, [user]);
  return (
    <>
    <CartProvider>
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
          name={"shoes"}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="home" size={24} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="cart"
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="cart" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="orders"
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
      </CartProvider>
    </>
  );
};

export default MainLayout;

const styles = StyleSheet.create({});
