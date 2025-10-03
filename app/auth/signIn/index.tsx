import CustomButton from '@/components/CustomButton';
import CustomTextInput from '@/components/CustomTextInput';
import { CustomeTitle } from '@/components/Typography';
import { useAuth } from '@/hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import { View, Alert, StyleSheet, Text } from 'react-native';

export default function Login(){
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading,setIsloading]=useState(false);
  const [error,setError]=useState("");
 const {logout,setUser,user}= useAuth();

  const handleSubmit =async () => {
    setIsloading(true);
    try {
      
      const tokenPromise = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/v1/auth/login`,{
       method:"POST",headers:{
        'accept': '*/*',
        "Content-Type":"application/json"
       }
       ,body:JSON.stringify({
         email,
         password
       })
      })
      if(!tokenPromise.ok){
       setError("Login faild pleace provid valid cridential.")
       throw new Error("Login faild pleace provid valid cridential.");
      }
      const {token} = await tokenPromise.json();
      AsyncStorage.setItem("authToken",token)
      const response =await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/v1/auth/me`,{
       headers:{
        "Authorization":"Bearer "+token
       }
      })
      if(!response.ok){
        setError("Something went wrong please tray again later.")
        throw new Error("Something went wrong please tray again later.")
      }
      const data = await response.json();
      AsyncStorage.setItem("appUser",JSON.stringify(data))
      setUser(data)
    } catch (error) {
      
    }finally{
      setIsloading(false);
    }
    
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

    <CustomeTitle title="Login to Shoe Haven" />
        </View>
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
        <Text>{error}</Text>
        <CustomButton
          title="Login"
          isLoading={isLoading}
          onPress={handleSubmit}
          disabled={password.length < 6 || !email}
          style={{ marginTop: 16 }}
        />
        <View><Text>{error}</Text></View>
        <CustomButton
          title="Clear"
          onPress={() => Alert.alert('Cancelled')}
          variant="outline"
          style={{ marginTop: 8 }}
        />
        <View style={{marginVertical:16,alignSelf:"center"}}>

        <Link href={"/auth/signUp"}>
          <Text style={styles.footer}>I have not any account register?</Text>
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
