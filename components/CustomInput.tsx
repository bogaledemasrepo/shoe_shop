import React from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

function CustomInput({
  icon,
  error,
  label,
  handleChangeText,
}: {
  icon: any;
  error?: string;
  label: string;
  handleChangeText: (text: string) => void;
}) {
  return (
    <View style={{}}>
      <Text
        style={{
          marginHorizontal: 8,
          marginVertical: 4,
          fontSize: 16,
          color: "#474444ff",
        }}
      >
        {label}
      </Text>
      <View style={styles.container}>
        {icon && (
          <MaterialCommunityIcons
            name={icon}
            size={24}
            color={"#64646491"}
            style={styles.icon}
          />
        )}
        <TextInput
          secureTextEntry={label == "Password"}
          style={{ flex: 1, color: "#636363dc" }}
          onChangeText={(text) => handleChangeText(text)}
        />
      </View>
      {error ? (
        <Text style={{ color: "#f8000086" }}>Error {error}.</Text>
      ) : (
        <></>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#eeeeeebd",
    borderRadius: 8,
    flexDirection: "row",
    width: "90%",
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginHorizontal: "auto",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    marginRight: 10,
  },
});

export default CustomInput;
