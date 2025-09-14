import CustomButton from '@/components/CustomButton';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import PhotoUpload from '@/components/PhotoUpload';
import { useAuth } from '@/hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';


const ProfileScreen= () => {
  const {user,setUser}=useAuth();
  const [name, setName] = useState<string>();
  const [email, setEmail] = useState<string>();

  const handleUpdateProfile = () => {
    if (!name || !email) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    Alert.alert('Success', 'Profile updated successfully!');
  };
  const handleLogout=async ()=>{
    try {
      await AsyncStorage.removeItem('appUser');
      await AsyncStorage.removeItem('authToken');
      setUser(null);
      
    } catch (error) {
      Alert.alert('Error', 'Failed to log out');
    }
  }
  useEffect(()=>{
    setEmail(user?.email)
    setName(user?.username)
  },[user])
  return (
    <ScrollView style={styles.container}>
      <CustomCard>
      <PhotoUpload onUpload={()=>{}} initialImage={user?.avatar} />
      </CustomCard>
      <View style={styles.formContainer}>
        <CustomTextInput
          label="Name"
          value={user?.username||name||""}
          onChangeText={setName}
          placeholder="Enter your name"
        />
        <CustomTextInput
          label="Email"
          value={user?.email||email||""}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          error={email?!email.includes('@') && email.length > 0 ? 'Please enter a valid email' : '':""}
        />
        <CustomButton
          title="Update Profile"
          onPress={handleUpdateProfile}
          style={styles.button}
          disabled={!name || !email || !email.includes('@')}
        />
        <CustomButton
          title="Logout"
          onPress={() =>handleLogout()}
          variant="outline"
          style={{ marginTop: 8 }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  avatarContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#4F46E5',
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  formContainer: {
    paddingHorizontal: 16,
  },
  button: {
    marginTop: 16,
    marginBottom: 24,
  },
   content: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
});

export default ProfileScreen;
