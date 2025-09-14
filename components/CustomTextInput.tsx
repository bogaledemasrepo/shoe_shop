import React, { useState } from 'react';
import { View, TextInput as RNTextInput, Text, Animated, StyleSheet } from 'react-native';

interface CustomTextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  [key: string]: any; // For additional TextInput props
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  error = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const animatedLabel = new Animated.Value(value ? 1 : 0);

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(animatedLabel, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(animatedLabel, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

//   const labelStyle = {
//     transform: [
//       {
//         translateY: animatedLabel.interpolate({
//           inputRange: [0, 1],
//           outputRange: [20, 0],
//         }),
//       },
//       {
//         scale: animatedLabel.interpolate({
//           inputRange: [0, 1],
//           outputRange: [1, 0.8],
//         }),
//       },
//     ],
//     ...styles.label,
//     color: isFocused || value ? '#4F46E5' : '#6B7280',
//   };

  return (
    <View style={styles.container}>
        <Animated.Text>
          {label}
        </Animated.Text>
      <View style={[styles.inputContainer, error && styles.errorBorder]}>
        <RNTextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={isFocused ? '' : placeholder}
          secureTextEntry={secureTextEntry}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginTop:8,
    backgroundColor: '#F9FAFB',
  },
  errorBorder: {
    borderColor: '#EF4444',
  },
  label: {
    position: 'absolute',
    top: 10,
    left: 15,
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    fontSize: 16,
    color: '#111827',
    height: 50,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
});

export default CustomTextInput;