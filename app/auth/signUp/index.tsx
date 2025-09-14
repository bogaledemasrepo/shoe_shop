import CustomButton from '@/components/CustomButton';
import CustomTextInput from '@/components/CustomTextInput';
import { CustomeTitle } from '@/components/Typography';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { View, Alert, StyleSheet, Text } from 'react-native';

export default function Register(){
  const [email, setEmail] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleSubmit = () => {
    Alert.alert('Form Submitted', `Email: ${email}, Password: ${password}`);
  };

  return (
    <View style={{
    flex: 1,
    backgroundColor: '#F9FAFB',
    width:"100%",
    position:"relative",
    display:"flex",
    justifyContent:"center"
  }}>
      <View style={{ padding: 16 }}>
        <View style={{alignSelf:"center",marginVertical:16}}>

    <CustomeTitle title="Register For Shoe Haven" />
        </View>
                <CustomTextInput
          label="Full Name"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter full name"
          // keyboardType=""
        />
        <CustomTextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
        />
        <CustomTextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          error={password.length < 6 && password.length > 0 ? 'Password must be at least 6 characters' : ''}
        />
        <CustomButton
          title="Register"
          onPress={handleSubmit}
          disabled={password.length < 6 || !email}
          style={{ marginTop: 16 }}
        />
        <CustomButton
          title="Clear"
          onPress={() => Alert.alert('Cancelled')}
          variant="outline"
          style={{ marginTop: 8 }}
        />
        <View style={{marginVertical:16,alignSelf:"center"}}>

        <Link href={"/auth/signIn"}>
          <Text style={styles.footer}>I have already an account login?</Text>
        </Link>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
    footer: {
      marginVertical:16,
    fontSize: 16,
    color: '#6B7280',
    fontStyle: 'italic',
  },})
