import { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet } from 'react-native';

export default function App() {
  const [name, setName] = useState('');

  return (
    <View style={s.screen}>
      <Image
        source={{ uri: 'https://picsum.photos/150' }}
        style={s.photo}
      />

      <TextInput
        placeholder="Type your name..."
        onChangeText={setName}
        style={{
          height: 40,
          margin: 12,
          borderWidth: 1,
          padding: 10,
          width: 200,
        }}
      />

      <Text style={s.name}>
        Hello, {name}!
      </Text>
    </View>
  );
}
// I change the stylesheet to make the profile screen look better. 04/12/2026
const s = StyleSheet.create({
  screen: { flex:1, alignItems:'center', justifyContent:'center' },
  photo: { width:120, height:120, borderRadius:60 },
  name: { fontSize:22, fontWeight:'bold', marginTop:12 },
  bio: { fontSize:14, color:'#888' }
});