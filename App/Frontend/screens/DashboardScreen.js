import { View, Text, Button } from 'react-native';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>User Dashboard</Text>
      <Text>Welcome to CareEase</Text>
      <View style={{ height: 20 }} />
      <Button title="Logout" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}
