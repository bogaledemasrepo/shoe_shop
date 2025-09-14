import CustomButton from '@/components/CustomButton';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import { CustomeSubTitle, CustomeTitle } from '@/components/Typography';
import { useCart } from '@/hooks/useCart';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Alert } from 'react-native';

interface Shoe {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ShopScreenProps {
  navigation: any; // Replace with proper navigation type (e.g., from @react-navigation/native)
}

const ShopScreen: React.FC<ShopScreenProps> = ({ navigation }) => {
  const [searchCategory, setSearchCategory] = useState<string>('');
  const {addToCart}=useCart();
  // Sample data (replace with API data)
  const allShoes: Shoe[] = [
    { id: '1', name: 'Air Max 90', price: 89.99, image: 'https://via.placeholder.com/150?text=Air+Max+90', category: 'Sneakers' },
    { id: '2', name: 'React Infinity', price: 120.50, image: 'https://via.placeholder.com/150?text=React+Infinity', category: 'Sneakers' },
    { id: '3', name: 'Zoom Fly', price: 99.99, image: 'https://via.placeholder.com/150?text=Zoom+Fly', category: 'Running' },
    { id: '4', name: 'Pegasus 40', price: 110.00, image: 'https://via.placeholder.com/150?text=Pegasus+40', category: 'Running' },
    { id: '5', name: 'Vaporfly Next', price: 150.00, image: 'https://via.placeholder.com/150?text=Vaporfly+Next', category: 'Running' },
    { id: '6', name: 'Free RN', price: 85.00, image: 'https://via.placeholder.com/150?text=Free+RN', category: 'Sneakers' },
    { id: '7', name: 'Metcon 8', price: 130.00, image: 'https://via.placeholder.com/150?text=Metcon+8', category: 'Training' },
    { id: '8', name: 'Leather Boots', price: 95.50, image: 'https://via.placeholder.com/150?text=Leather+Boots', category: 'Boots' },
  ];

  // Filter shoes based on searchCategory (simulating searchParams)
  const filteredShoes = searchCategory
    ? allShoes.filter((shoe) =>
        shoe.category.toLowerCase().includes(searchCategory.toLowerCase())
      )
    : allShoes;

  const recommendedShoes = filteredShoes.slice(0, 4); // Limit to 4 for recommended
  const popularShoes = filteredShoes; // All filtered for popular

  const handleAddToCart = (shoe: Shoe) => {
    addToCart(shoe,1)
    Alert.alert('Success', `${shoe.name} added to cart!`);
  };

  const handleShoePress = (shoe: Shoe) => {
    navigation.navigate('ShoeDetails', { shoeId: shoe.id, shoeName: shoe.name });
  };

  const renderRecommendedShoe = ({ item }: { item: Shoe }) => (
    <Link
    href={`/main/shoes/${item.id}`} onPress={()=>console.log("Pressed!")} asChild>
    <CustomCard
      style={styles.recommendedCard}
    >
      <View style={{height:"100%",width:"100%",position:"relative"}}>

      <CustomeTitle title={item.name} />
      <CustomeSubTitle subtitle={`$${item.price.toFixed(2)}`} />
      <Text style={styles.content}>{`Category: ${item.category}`}</Text>
      <Image
        source={require('@/assets/images/heroimage.png')}
        style={styles.shoeImage}
        resizeMode="cover"
      />
      <CustomButton
        title="Add to Cart"
        onPress={() => handleAddToCart(item)}
        style={styles.button}
      />
      </View>
    </CustomCard>
    </Link>
  );

  const renderPopularShoe = ({ item }: { item: Shoe }) => (
    <Link href={`/main/shoes/${item.id}`} asChild>
    <CustomCard
      style={styles.popularCard}
    >
      <View style={{
        position:"relative",
    width:"100%",
    height:240}}>
      <CustomeTitle title={item.name}/>
      <CustomeSubTitle subtitle={`$${item.price.toFixed(2)}`} />
      <Text style={styles.content}>{`Category: ${item.category}`}</Text>
      <Image
        source={require('@/assets/images/heroimage.png')}
        style={styles.shoeImage}
        resizeMode="cover"
      />
      <CustomButton
        title="Add to Cart"
        onPress={() => handleAddToCart(item)}
        style={styles.button}
      />
      </View>
    </CustomCard>
    </Link>
  );

  return (
    <View style={{width:"100%",height:"100%"}}>
      <>
          
        </>
    <FlatList
      style={styles.container}
      ListHeaderComponent={
        <>
          <View style={styles.searchContainer}>
            <CustomTextInput
              label=""
              value={searchCategory}
              onChangeText={setSearchCategory}
              placeholder="e.g., Sneakers, Boots"
            />
          </View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended Products</Text>
          </View>
          {recommendedShoes.length > 0 ? (
            <FlatList
              data={recommendedShoes}
              renderItem={renderRecommendedShoe}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recommendedList}
            />
          ) : (
            <Text style={styles.noResults}>No recommended products found</Text>
          )}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Products</Text>
          </View>
        </>
      }
      data={popularShoes}
      renderItem={renderPopularShoe}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.popularList}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <Text style={styles.noResults}>No popular products found</Text>
      }
    />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4F46E5',
    textDecorationLine: 'underline',
  },
  recommendedList: {
  },
  popularList: {
    paddingBottom: 24,
  },
  recommendedCard: {
    position:"relative",
    width: 200,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    height:240
  },
  popularCard: {
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
  },
  shoeImage: {
    position:"absolute",
    width: '100%',
    height: "100%",
    borderRadius: 8,
    marginBottom: 8,
  },
  button: {
    marginTop: 8,
    position:"absolute",
    bottom:8,
    marginHorizontal:"auto",
    width:"100%"
  },
  noResults: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    padding: 16,
  },
  content:{
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  }
});

export default ShopScreen;