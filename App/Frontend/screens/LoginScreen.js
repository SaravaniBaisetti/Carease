import { View, Text, Button } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Login Screen</Text>
      <Button title="Login (Mock)" onPress={() => navigation.navigate('Dashboard')} />
    </View>
  );
}
