import CustomButton from '@/components/CustomButton';
import CustomCard from '@/components/CustomCard';
import { CustomeSubTitle, CustomeTitle } from '@/components/Typography';
import { useCart } from '@/hooks/useCart';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const CartScreen=()=> {
  const {addToCart,cart,clearCart,removeFromCart,updateQuantity}=useCart();

  const handleRemoveItem = (id: string) => {
    removeFromCart(id)
    Alert.alert('Success', 'Item removed from cart');
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Error', 'Your cart is empty');
      return;
    }
    router.navigate("/main/cart/Checkout"); 
    // Placeholder navigation
  };
  
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <CustomCard style={styles.card}
    >
      <CustomeTitle  title={item.name} />
      <CustomeSubTitle subtitle={`Price: $${item.price.toFixed(2)}`} />
      <Text style={styles.content}>{`Quantity: ${item.quantity}`}</Text>
      <CustomButton
        title="Remove"
        onPress={() => handleRemoveItem(item.id)}
        variant="outline"
        style={styles.button}
      />
    </CustomCard>
  );

  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <CustomCard
          style={styles.card}
        >
          <CustomeTitle title="Your Cart is Empty" />
          <Text style={styles.content}>{"Add some stylish shoes to your cart to get started!"}</Text>
          <CustomButton
            title="Shop Now"
            onPress={() => router.navigate("/main/shoes")}
            style={styles.button}
          />
        </CustomCard>
      ) : (
        <>
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
          />
          <CustomCard
            
            style={{...styles.card, ...styles.totalCard}}
          ><CustomeTitle title="Cart Total" />
          <Text style={styles.content}>{`Total: $${calculateTotal()}`}</Text>
            <CustomButton
              title="Proceed to Checkout"
              onPress={handleCheckout}
              style={styles.button}
            />
          </CustomCard>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  card: {
    marginBottom: 16,
  },
  totalCard: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  button: {
    marginTop: 8,
  },
       content: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
});

export default CartScreen;
