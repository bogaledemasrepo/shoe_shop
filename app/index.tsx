import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const Home = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shoe Shop</Text>
      <Text style={styles.discription}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt vitae
        enim incidunt quod nostrum ipsum assumenda repudiandae est accusamus
        laborum aliquam quibusdam .
      </Text>
      <Link href={"/auth/signIn"} asChild>
        <TouchableOpacity style={styles.btn}>
          <Text style={{ fontSize: 18, color: "#fff", paddingHorizontal: 16 }}>
            Get Started
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    backgroundColor: "#2222228f",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#f8b82fff",
    textDecorationLine: "underline",
  },
  discription: {
    textAlign: "justify",
    margin: 16,
    color: "#fff",
    fontSize: 16,
  },
  btn: {
    padding: 8,
    borderWidth: 2,
    borderColor: "#c99321ff",
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: "#222222a4",
  },
});
