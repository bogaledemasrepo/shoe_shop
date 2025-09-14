import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, Alert } from 'react-native';
import { Link, router } from 'expo-router';
import { useCart } from '@/hooks/useCart';
import { CustomeSubTitle, CustomeTitle } from '@/components/Typography';
import CustomCard from '@/components/CustomCard';
import CustomTextInput from '@/components/CustomTextInput';
import CustomButton from '@/components/CustomButton';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

export default function CheckoutScreen() {
  const { cart, clearCart } = useCart();
  const [shippingAddress, setShippingAddress] = useState('');

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      Alert.alert('Error', 'Your cart is empty');
      return;
    }
    if (!shippingAddress) {
      Alert.alert('Error', 'Please enter a shipping address');
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user123', // Replace with actual user ID from auth
          items: cart.map((item) => ({
            shoeId: item.id,
            quantity: item.quantity,
          })),
          shippingAddress,
          total: parseFloat(calculateTotal()),
        }),
      });
      if (response.ok) {
        clearCart();
        Alert.alert('Success', 'Order placed successfully!');
        router.push('/main/orders');
      } else {
        Alert.alert('Error', 'Failed to place order');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to place order');
    }
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <CustomCard
      style={styles.card}
    >
        <CustomeTitle title={item.name} />
        <CustomeSubTitle subtitle={`Price: $${item.price.toFixed(2)}`} />
        <Text>{`Category: ${item.category}\nQuantity: ${item.quantity}`}</Text>
    </CustomCard>
  );

  return (
    <ScrollView style={styles.container}>
      <CustomCard
        
        style={styles.card}
      >
        <CustomeTitle title="Order Summary" />
        {cart.length === 0 ? (
          <Text style={styles.noItems}>No items in cart</Text>
        ) : (
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
        <Text style={styles.totalText}>Total: ${calculateTotal()}</Text>
      </CustomCard>
      <CustomCard
        
        style={styles.card}
      ><CustomeTitle title="Shipping Address" />
        <CustomTextInput
          label="Address"
          value={shippingAddress}
          onChangeText={setShippingAddress}
          placeholder="Enter your shipping address"
        />
      </CustomCard>
      <CustomButton
        title="Place Order"
        onPress={handlePlaceOrder}
        style={styles.button}
      />
      <Link href="/main/cart" asChild>
        <CustomButton
                  title="Back to Cart"
                  variant="outline"
                  style={styles.button} onPress={function (){}}        />
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  noItems: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    padding: 16,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4F46E5',
    marginTop: 12,
    textAlign: 'right',
  },
  button: {
    marginHorizontal: 16,
    marginVertical: 12,
  },
});