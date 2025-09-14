import CustomButton from '@/components/CustomButton';
import { CustomeSubTitle, CustomeTitle } from '@/components/Typography';
import { router } from 'expo-router';
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

interface HomeScreenProps {
  navigation: any; 
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const handleGetStarted = () => {
    router.navigate("/auth/signIn"); 
  };

  return (
    <View style={styles.container}>
     
      <View style={styles.imageContainer}>
        <Image
          source={require('@/assets/images/heroimage.png')}
          style={styles.shoeImage}
          resizeMode="cover"
        />
      </View>
      <View>

        <View style={{margin:16}}>
          <CustomeTitle title="Welcome to Shoe Haven" />
          <CustomeSubTitle subtitle="Discover Your Perfect Pair" />
                  <Text style={[styles.content]}>
          {"Explore our curated collection of stylish and comfortable shoes for every occasion. Step into quality and fashion today!"}
        </Text>
        </View>
      <CustomButton
        title="Get Started"
        onPress={handleGetStarted}
        style={styles.button}
        />
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    width:"100%",
    position:"relative"
  },
  imageContainer: {
    width:"100%",
    height:"50%",
    alignItems: 'center',
    marginVertical: 16,
  },
  shoeImage: {
    flex:1,
    objectFit:"contain"
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  button: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
    content: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
  
});

export default HomeScreen;