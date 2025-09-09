import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";

const SignUp = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState({ name: "", email: "", password: "" });
  const handleSubmit = async () => {
    const response = await fetch("");
    if (response.ok) {
    }
  };
  return (
    <View style={styles.container}>
      <CustomInput
        error={form.name}
        handleChangeText={(text: string) =>
          setForm((prev) => {
            return { ...prev, name: text };
          })
        }
        label="Name"
        icon="account"
      />
      <CustomInput
        error={form.email}
        handleChangeText={(text: string) =>
          setForm((prev) => {
            return { ...prev, email: text };
          })
        }
        label="Email"
        icon="email"
      />
      <CustomInput
        error={form.password}
        handleChangeText={(text: string) =>
          setForm((prev) => {
            return { ...prev, password: text };
          })
        }
        label="Password"
        icon="lock"
      />
      <CustomButton label="Register" isLoading={false} onSubmit={() => {}} />
      <Link href={"/auth/signIn"} asChild>
        <Text style={styles.paragraph}>
          I have already un account go to{" "}
          <Text style={{ color: "#194885ff", fontWeight: "semibold" }}>
            Sign Up
          </Text>
        </Text>
      </Link>
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2222226c",
  },
  paragraph: {
    marginHorizontal: 8,
    marginVertical: 12,
    fontSize: 16,
    color: "#474444ff",
  },
});
