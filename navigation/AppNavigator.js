import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import SubmitIssueScreen from '../screens/SubmitIssueScreen';
import IssueDetailScreen from '../screens/IssueDetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Create Account' }} />
        <Stack.Screen name="MainApp" component={HomeScreen} options={{ title: 'CampusCare' }} />
        <Stack.Screen name="SubmitIssue" component={SubmitIssueScreen} options={{ title: 'Report Issue' }} />
        <Stack.Screen name="IssueDetail" component={IssueDetailScreen} options={{ title: 'Issue Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}