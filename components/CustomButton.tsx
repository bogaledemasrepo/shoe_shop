import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
interface Props {
  label: string;
  isLoading: boolean;
  onSubmit: () => void;
}
const CustomButton = ({ label, isLoading, onSubmit }: Props) => {
  return (
    <TouchableOpacity
      style={{
        width: "90%",
        marginHorizontal: "auto",
        paddingHorizontal: 8,
        paddingVertical: 12,
        borderWidth: 2,
        borderColor: "#c99321ff",
        marginVertical: 8,
        borderRadius: 8,
        backgroundColor: "#222222a4",
      }}
      onPress={onSubmit}
    >
      {isLoading ? (
        <ActivityIndicator color={"#fff"} size={24} />
      ) : (
        <Text style={{ fontSize: 18, textAlign: "center", color: "#fff" }}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  btn: {
    padding: 8,
    borderWidth: 2,
    borderColor: "#c99321ff",
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: "#222222a4",
  },
});
