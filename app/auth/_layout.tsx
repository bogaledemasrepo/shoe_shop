import { StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import { Stack, router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';

const AuthLayout = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (user!=null) {
      router.replace('/main/shoes');
    }
  }, [user]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="signIn/index" />
      <Stack.Screen name="signUp/index" />
    </Stack>
  );
};

export default AuthLayout;

const styles = StyleSheet.create({});
