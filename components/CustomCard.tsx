import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface CustomCardProps {

  style?: ViewStyle;
  children:ReactNode
}

const CustomCard: React.FC<CustomCardProps> = ({
  style,children
}) => {
  return (
    <View style={[styles.card, style]}>
           {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },


});

export default CustomCard;



