// src/screens/ThankYouScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ThankYou'>;

export default function ThankYouScreen({ route, navigation }: Props) {
  const { rating } = route.params;
  const isHighRating = rating >= 4;

  // Ye function ab "Done" dabane par Google khol dega
  const handleDone = () => {
    Linking.openURL('https://www.google.com').catch(err => 
      console.error("Couldn't load page", err)
    );
    
    // Agar aap chahte hain ki Google khulne ke baad app wapas shuruwat par chala jaye 
    // toh niche wali line se '//' hata dein:
    // navigation.popToTop(); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{isHighRating ? '✅' : '⚠️'}</Text>
      
      <Text style={[styles.title, { color: isHighRating ? '#00b359' : '#333' }]}>
        {isHighRating ? 'Thank You!' : 'We are sorry!'}
      </Text>
      
      <Text style={styles.subtitle}>
        {isHighRating 
          ? 'We are glad you liked our service.' 
          : 'We apologize for the inconvenience and will work to improve.'}
      </Text>

      <Text style={styles.ratingText}>You rated: {rating} Stars</Text>

      {/* Button ka naam 'Done' hai, par ye Google kholega */}
      <TouchableOpacity 
        style={styles.button}
        onPress={handleDone}
      >
        <Text style={styles.buttonText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20 },
  icon: { fontSize: 80, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 20, textAlign: 'center' },
  ratingText: { fontSize: 18, fontWeight: '600', marginBottom: 40, color: '#333' },
  
  button: { 
    backgroundColor: '#333', 
    paddingVertical: 15, 
    paddingHorizontal: 60, 
    borderRadius: 8,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center'
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});