// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import FeedbackScreen from '../screens/FeedbackScreen';
import ThankYouScreen from '../screens/ThankYouScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Notice: 'export default' hona zaroori hai
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Feedback" component={FeedbackScreen} />
        <Stack.Screen name="ThankYou" component={ThankYouScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}