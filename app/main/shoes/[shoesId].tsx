import React from 'react';
import { View, Text, Image, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';
import CustomButton from '@/components/CustomButton';
import { CustomeSubTitle, CustomeTitle } from '@/components/Typography';
import CustomCard from '@/components/CustomCard';

export default function ShoeDetailScreen() {
  const { shoesId, name } = useLocalSearchParams(); // Get dynamic param (id) and searchParam (name)

  // Sample shoe data (replace with API fetch using id)
  const shoe = {
    id: shoesId as string,
    name: name as string || 'Unknown Shoe',
    price: 89.99,
    category: 'Sneakers',
    image: `https://via.placeholder.com/300?text=${encodeURIComponent(name as string || 'Shoe')}`,
    description: 'A stylish and comfortable shoe perfect for everyday wear.',
  };

  const handleAddToCart = () => {
    Alert.alert('Success', `${shoe.name} added to cart!`);
    // Add logic to update cart state or API
  };

  return (
    <View style={styles.container}>
      <CustomCard style={styles.card}
      ><CustomeTitle title={shoe.name} />
      <CustomeSubTitle subtitle={`$${shoe.price.toFixed(2)}`} />
      <Text style={styles.content}>{`Category: ${shoe.category}\n\n${shoe.description}`}</Text>
        <Image
          source={{ uri: shoe.image }}
          style={styles.shoeImage}
          resizeMode="cover"
        />
        <CustomButton
          title="Add to Cart"
          onPress={handleAddToCart}
          style={styles.button}
        />
      </CustomCard>
      <Link href="/main/shoes" asChild>
        <CustomButton
                  title="Back to Shop"
                  variant="outline"
                  style={styles.button} onPress={function (){}}        />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  card: {
    marginHorizontal: 16,
    marginVertical: 16,
  },
  shoeImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    marginHorizontal: 16,
    marginVertical: 12,
  },
    content:{
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  }
});