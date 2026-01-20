// src/screens/FeedbackScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useNavigation } from '@react-navigation/native';

type FeedbackScreenProp = NativeStackNavigationProp<RootStackParamList, 'Feedback'>;

// Spec 2.4: Low rating options
const LOW_RATING_REASONS = [
  "Poor customer service",
  "Late delivery",
  "Product quality issues"
];

// Spec 2.6: Default Tags
const TAGS = ["Support", "Quality", "Delivery", "Pricing", "Service"];

export default function FeedbackScreen() {
  const navigation = useNavigation<FeedbackScreenProp>();
  
  // State variables
  const [rating, setRating] = useState<number>(0);
  const [reason, setReason] = useState<string | null>(null); // For low rating reason
  const [selectedTags, setSelectedTags] = useState<string[]>([]); // For tags
  const [comment, setComment] = useState('');

  // Spec 2.3: Colors based on rating
  const getStarColor = (star: number) => {
    if (rating === 0) return '#dfdfdf';
    if (rating <= 3) return '#ff5757'; // Red for 1-3
    return '#00b359'; // Green for 4-5
  };

  // Logic to handle Tag Selection (Max 3) 
  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      if (selectedTags.length < 3) {
        setSelectedTags([...selectedTags, tag]);
      } else {
        Alert.alert("Limit Reached", "You can select up to 3 tags only.");
      }
    }
  };

  const handleSubmit = () => {
    // Validation [cite: 47]
    if (rating === 0) {
      Alert.alert("Required", "Please select a rating!");
      return;
    }
    // Spec 34-37: Reason is mandatory if rating is low (1-3)
    if (rating <= 3 && !reason) {
      Alert.alert("Required", "Please tell us what went wrong.");
      return;
    }

    // Submit Logic
    console.log({ rating, reason, selectedTags, comment }); // For debugging
    navigation.navigate('ThankYou', { rating: rating }); 
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* 2.2 Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feedback Survey</Text>
        <Text style={styles.headerSubtitle}>How was your experience?</Text>
      </View>

      {/* 2.3 Star Rating Section */}
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => { setRating(star); setReason(null); }}>
            <Text style={[styles.star, { color: star <= rating ? getStarColor(star) : '#dfdfdf' }]}>
              ★
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 2.4 Feedback Options (Visible only if rating <= 3) */}
      {rating > 0 && rating <= 3 && (
        <View style={styles.section}>
          <Text style={styles.label}>What went wrong? *</Text>
          {LOW_RATING_REASONS.map((opt) => (
            <TouchableOpacity 
              key={opt} 
              style={[styles.optionButton, reason === opt && styles.optionSelected]}
              onPress={() => setReason(opt)}
            >
              <Text style={[styles.optionText, reason === opt && styles.optionTextSelected]}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* 2.6 Tag Selection */}
      <View style={styles.section}>
        <Text style={styles.label}>Select Tags (Max 3)</Text>
        <View style={styles.tagsContainer}>
          {TAGS.map((tag) => (
            <TouchableOpacity 
              key={tag} 
              style={[styles.tag, selectedTags.includes(tag) && styles.tagSelected]}
              onPress={() => toggleTag(tag)}
            >
              <Text style={[styles.tagText, selectedTags.includes(tag) && styles.tagTextSelected]}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 2.5 Additional Comments */}
      <View style={styles.section}>
        <Text style={styles.label}>Additional Comments</Text>
        <TextInput
          style={styles.input}
          multiline
          placeholder="Type here..."
          maxLength={500}
          value={comment}
          onChangeText={setComment}
        />
        <Text style={styles.counter}>{comment.length}/500</Text>
      </View>

      {/* 2.7 Submit Button */}
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: rating > 0 ? '#333' : '#ccc' }]} 
        onPress={handleSubmit}
        disabled={rating === 0}
      >
        <Text style={styles.buttonText}>Submit Feedback</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { marginBottom: 20, alignItems: 'center', marginTop: 40 }, // Added marginTop for safe area
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#666', marginTop: 5 },
  
  starsContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  star: { fontSize: 50, marginHorizontal: 5 },

  section: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 10 },
  
  // Styles for Low Rating Options
  optionButton: { padding: 12, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 8 },
  optionSelected: { backgroundColor: '#ffe6e6', borderColor: '#ff5757' },
  optionText: { color: '#333' },
  optionTextSelected: { color: '#d93025', fontWeight: 'bold' },

  // Styles for Tags
  tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tag: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#f0f0f0', marginBottom: 5, marginRight: 5 },
  tagSelected: { backgroundColor: '#333' },
  tagText: { color: '#333' },
  tagTextSelected: { color: '#fff', fontWeight: 'bold' },

  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, height: 100, textAlignVertical: 'top' },
  counter: { textAlign: 'right', color: '#999', fontSize: 12, marginTop: 5 },
  
  button: { padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});