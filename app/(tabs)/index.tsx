import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';


const SUPABASE_URL = "https://yoalqczfcymabwlynomy.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvYWxxY3pmY3ltYWJ3bHlub215Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MzU5NDUsImV4cCI6MjA3OTIxMTk0NX0.q3t7FSbPV5MxAX5GOEnVvEfzKnp0-0FczswRTYiGGqs";

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  "https://yoalqczfcymabwlynomy.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvYWxxY3pmY3ltYWJ3bHlub215Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MzU5NDUsImV4cCI6MjA3OTIxMTk0NX0.q3t7FSbPV5MxAX5GOEnVvEfzKnp0-0FczswRTYiGGqs"
);

type Message = {
  id: string;
  username: string;
  messagecontent: string;
};

export default function ChatScreen() {
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  async function signUp() {
    if (!username || !password) return Alert.alert("Enter username and password");
    const res = await fetch(`${SUPABASE_URL}/rest/v1/users`, {
        method: "POST",
        headers: {
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([{ username, password }]),
      });
      setIsLoggedIn(true);
      loadMessages();
  }

  async function signIn() {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/users?username=eq.${username}&password=eq.${password}`, {
        headers: {
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${SUPABASE_KEY}`,
        },
      });
      const data = await res.json();
      if (data.length === 0) return Alert.alert("Please enter correct username and password");
      setIsLoggedIn(true);
      loadMessages();
  }

  
  async function loadMessages() {
  const { data, error } = await supabase
    .from("messages")
    .select("*")

  setMessages(data ?? []);
  }


  async function sendMessage() {
    const { data, error } = await supabase
    .from("messages")
    .insert([{ username: username, messagecontent: message }]);
    console.log(data, error);

    loadMessages(); 
  }





  if (!isLoggedIn) {
  
    return (
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
        headerImage={<IconSymbol size={310} color="#808080" name="chevron.left.forwardslash.chevron.right" />}>
        <ThemedText style={styles.titleContainer} type="title">CHAT ROOM</ThemedText>

        <TextInput
          style={styles.input}
          placeholder="Enter Username"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter Password"
          secureTextEntry
          onChangeText={setPassword}
        />

        <View style={styles.fixToText}>
          <Button title="Sign Up" onPress={signUp} />
          <Button title="Sign In" onPress={signIn} />
        </View>
      </ParallaxScrollView>
    );
  }

  
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={<IconSymbol size={310} color="#808080" name="chevron.left.forwardslash.chevron.right" />}>
      
      <ThemedText style={{ margin: 10 }} type="title">MESSAGES</ThemedText>
      <ThemedText style={{ margin: 10 }} type="subtitle">Logged in as: {username}</ThemedText>

      <TextInput
        style={{ height: 40, margin: 12, borderWidth: 1, padding: 10, color: 'white'}}
        placeholder="Write Message Here"
        value={message}
        onChangeText={setMessage}
      />
      <Button title="Send Message" onPress={sendMessage} />


      <Text style={{color: 'white'}}>
        {messages.length > 0
    ? `${messages[messages.length - 5].username}: ${messages[messages.length - 5].messagecontent}`
    : "Not enough messages yet."}
      </Text>
      <Text style={{color: 'white'}}>
        {messages.length > 0
    ? `${messages[messages.length - 4].username}: ${messages[messages.length - 4].messagecontent}`
    : "Not enough messages yet."}
      </Text>
      <Text style={{color: 'white'}}>
        {messages.length > 0
    ? `${messages[messages.length - 3].username}: ${messages[messages.length - 3].messagecontent}`
    : "Not enough messages yet."}
      </Text>
      <Text style={{color: 'white'}}>
        {messages.length > 0
    ? `${messages[messages.length - 2].username}: ${messages[messages.length - 2].messagecontent}`
    : "Not enough messages yet."}
      </Text>
      <Text style={{color: 'white'}}>
        {messages.length > 0
    ? `${messages[messages.length - 1].username}: ${messages[messages.length - 1].messagecontent}`
    : "Not enough messages yet."}
      </Text>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: { color: '#808080', bottom: -90, left: -35, position: 'absolute' },
  titleContainer: { flexDirection: 'row', alignItems: 'center', textAlign: 'center', gap: 8 },
  input: { height: 40, margin: 12, borderWidth: 1, padding: 10, color: 'white'},
  fixToText: { flexDirection: 'row', justifyContent: 'space-between' },
});
