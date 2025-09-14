import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, FlatList, TouchableOpacity, Animated } from 'react-native';
import { router } from 'expo-router';
import CustomTextInput from './CustomTextInput';
import CustomButton from './CustomButton';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const categories = ['All', 'Sneakers', 'Running', 'Boots', 'Training'];

const SearchInput: React.FC<SearchInputProps> = ({ value, onChangeText, placeholder }) => {
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const animatedOpacity = new Animated.Value(0);

  const toggleFilter = () => {
    setIsFilterVisible(!isFilterVisible);
    Animated.timing(animatedOpacity, {
      toValue: isFilterVisible ? 0 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const selectCategory = (category: string) => {
    const newValue = category === 'All' ? '' : category;
    onChangeText(newValue);
    router.replace(`/main/shoes?category=${encodeURIComponent(newValue)}`);
    toggleFilter();
  };

  const renderCategory = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.categoryItem}
      onPress={() => selectCategory(item)}
    >
      <Text style={styles.categoryText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <CustomTextInput
          label="Search by Category"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder || 'e.g., Sneakers, Boots'}
          style={styles.input}
        />
        <CustomButton
          title="Filter"
          onPress={toggleFilter}
          variant="outline"
          style={styles.filterButton}
        />
      </View>
      <Modal
        visible={isFilterVisible}
        transparent
        animationType="fade"
        onRequestClose={toggleFilter}
      >
        <View style={styles.modalOverlay}>
          <Animated.View style={[styles.modalContent, { opacity: animatedOpacity }]}>
            <FlatList
              data={categories}
              renderItem={renderCategory}
              keyExtractor={(item) => item}
              style={styles.categoryList}
            />
            <CustomButton
              title="Close"
              onPress={toggleFilter}
              style={styles.closeButton}
            />
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginRight: 8,
  },
  filterButton: {
    width: 100,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    width: '80%',
    maxHeight: '50%',
  },
  categoryList: {
    flexGrow: 0,
  },
  categoryItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#D1D5DB',
  },
  categoryText: {
    fontSize: 16,
    color: '#4F46E5',
    fontWeight: '500',
  },
  closeButton: {
    marginTop: 12,
  },
});

export default SearchInput;