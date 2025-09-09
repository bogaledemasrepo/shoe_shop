import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { Link, useRouter } from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";

const SignIn = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState({
    email: "",
    password: "",
  });
  const handleSubmit = () => {
    router.navigate("/main");
  };
  return (
    <View style={styles.container}>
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
        error={error.password}
        handleChangeText={(text: string) =>
          setForm((prev) => {
            return { ...prev, password: text };
          })
        }
        label="Password"
        icon="lock"
      />
      <CustomButton label="Login" isLoading={false} onSubmit={handleSubmit} />
      <Link href={"/auth/signUp"} asChild>
        <Text style={styles.paragraph}>
          I have't un account go to{" "}
          <Text style={{ color: "#194885ff", fontWeight: "semibold" }}>
            Sign Up
          </Text>
        </Text>
      </Link>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2222226c",
    gap: 8,
  },
  paragraph: {
    marginHorizontal: 8,
    marginVertical: 12,
    fontSize: 16,
    color: "#474444ff",
  },
});
