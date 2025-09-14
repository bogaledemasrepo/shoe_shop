import CustomButton from '@/components/CustomButton';
import CustomCard from '@/components/CustomCard';
import { CustomeSubTitle, CustomeTitle } from '@/components/Typography';
import { Link } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Delivered' | 'Processing' | 'Cancelled';
}

interface OrdersScreenProps {
  navigation: any; // Replace with proper navigation type (e.g., from @react-navigation/native)
}

const OrdersScreen: React.FC<OrdersScreenProps> = ({ navigation }) => {
  // Sample data (replace with API data in a real app)
  const orders: Order[] = [
    { id: 'ORD001', date: '2025-09-10', total: 89.99, status: 'Delivered' },
    { id: 'ORD002', date: '2025-09-08', total: 120.50, status: 'Processing' },
    { id: 'ORD003', date: '2025-09-05', total: 65.00, status: 'Cancelled' },
  ];

  const renderOrder = ({ item }: { item: Order }) => (
    <CustomCard
      
      style={styles.card}
    >
      <CustomeTitle title={`Order #${item.id}`} />
      <CustomeSubTitle subtitle={`Date: ${item.date}`} />
      <Text style={styles.content}>{`Total: $${item.total.toFixed(2)}\nStatus: ${item.status}`}</Text>
      <Link href={`/main/orders/${item.id}`} asChild>
      <CustomButton
        title="View Details"
        onPress={() =>{}}
        variant="outline"
        style={styles.button}
        />
        </Link>
    </CustomCard>
  );

  return (
    <View style={styles.container}>
      {orders.length === 0 ? (
        <CustomCard
          style={styles.card}
        >
          <CustomeTitle title="No Orders" />
          <Text style={styles.content}>{"You haven't placed any orders yet. Start shopping to see your orders here!"}</Text>
          <CustomButton
            title="Shop Now"
            onPress={() => navigation.navigate('Shop')}
            style={styles.button}
          />
        </CustomCard>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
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

export default OrdersScreen;