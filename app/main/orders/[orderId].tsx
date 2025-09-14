import CustomButton from '@/components/CustomButton';
import CustomCard from '@/components/CustomCard';
import { CustomeSubTitle, CustomeTitle } from '@/components/Typography';
import { Link, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Processing' | 'Cancelled';
  items: OrderItem[];
  total: number;
}

interface OrderDetailScreenProps {
  route: any; // Replace with proper navigation type (e.g., from @react-navigation/native)
  navigation: any;
}

const OrderDetailScreen: React.FC<OrderDetailScreenProps> = () => {
  const { orderId, name } = useLocalSearchParams();

  // Sample order data (replace with API fetch in a real app)
  const order: Order = {
    id: orderId as string,
    date: '2025-09-10',
    status: 'Delivered',
    items: [
      { id: '1', name: 'Air Max 90', price: 89.99, quantity: 1 },
      { id: '2', name: 'React Infinity', price: 120.50, quantity: 1 },
    ],
    total: 210.49,
  };

  const renderOrderItem = ({ item }: { item: OrderItem }) => (
    <CustomCard style={styles.itemCard}
    >
        <CustomeTitle title={item.name} />
        <CustomeSubTitle subtitle={`Price: $${item.price.toFixed(2)}`} />
        <Text style={styles.content}>{`Quantity: ${item.quantity}`}</Text>
    </CustomCard>
  );

  return (
    <ScrollView style={styles.container}>
      <CustomCard style={styles.card}
      >
        <CustomeTitle title={`Order #${order.id}`} />
        <CustomeSubTitle subtitle={`Placed on: ${order.date}`} />
        <Text>{`Status: ${order.status}`}</Text>
      </CustomCard>
      <CustomCard
        
        style={styles.card}
      ><CustomeTitle title="Order Items" />
        <FlatList
          data={order.items}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </CustomCard>
      <CustomCard
        style={styles.card}
      >
        <CustomeTitle title="Order Summary" />
        <Text style={styles.content}>{`Total: $${order.total.toFixed(2)}`}</Text>
      </CustomCard>
      <Link href={"/main/orders"} asChild>
      <CustomButton
        title="Back to Orders"
        onPress={function(){}}
        variant="outline"
        style={styles.button}
        />
        </Link>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  itemCard: {
    marginBottom: 8,
    marginHorizontal: 8,
  },
  button: {
    marginHorizontal: 16,
    marginVertical: 24,
  },
  content:{
fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  }
});

export default OrderDetailScreen;