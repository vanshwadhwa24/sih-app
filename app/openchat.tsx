import React, { useState } from "react";
import { 
  FlatList, 
  Image, 
  KeyboardAvoidingView, 
  Platform, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View 
} from "react-native";

// Example initial messages for different friends
const initialMessages = {
  "1": [
    { id: "1", text: "Hey, how are you?", sender: "friend", time: "09:30 AM" },
    { id: "2", text: "I'm good! How about you?", sender: "me", time: "09:31 AM" },
    { id: "3", text: "Doing well, thanks!", sender: "friend", time: "09:32 AM" },
  ],
  "2": [
    { id: "1", text: "Let's meet tomorrow.", sender: "friend", time: "08:15 AM" },
    { id: "2", text: "Sure! What time works for you?", sender: "me", time: "08:16 AM" },
  ],
  "3": [
    { id: "1", text: "Sent the documents.", sender: "friend", time: "Yesterday" },
    { id: "2", text: "Got them, thanks!", sender: "me", time: "Yesterday" },
  ],
  "4": [
    { id: "1", text: "Thank you!", sender: "friend", time: "Yesterday" },
    { id: "2", text: "You're welcome!", sender: "me", time: "Yesterday" },
  ],
};

interface OpenChatProps {
  friend: {
    id: string;
    name: string;
    avatar: string;
    status: string;
  };
  onBackPress: () => void;
}

export default function OpenChat({ friend, onBackPress }: OpenChatProps) {
  const [input, setInput] = useState("");
  const [chatMessages, setChatMessages] = useState(
    initialMessages[friend.id] || []
  );

  const sendMessage = () => {
    if (input.trim() === "") return;
    setChatMessages([
      ...chatMessages,
      {
        id: String(chatMessages.length + 1),
        text: input,
        sender: "me",
        time: "Now",
      },
    ]);
    setInput("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={onBackPress}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Image source={{ uri: friend.avatar }} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{friend.name}</Text>
          <Text style={styles.status}>{friend.status}</Text>
        </View>
      </View>

      {/* Chat Messages */}
      <FlatList
        data={chatMessages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageContainer,
              item.sender === "me" ? styles.myMessage : styles.friendMessage,
            ]}
          >
            <Text style={styles.messageText}>{item.text}</Text>
            <Text style={styles.messageTime}>{item.time}</Text>
          </View>
        )}
        contentContainerStyle={styles.messagesList}
        inverted
      />

      {/* Input Bar */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Type a message"
          placeholderTextColor="#888"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#181818",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#232323",
    paddingVertical: 16,
    paddingHorizontal: 18,
    paddingTop: 50, // Account for status bar
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  backButton: {
    paddingRight: 12,
    paddingVertical: 4,
  },
  backButtonText: {
    color: "#3e8cff",
    fontSize: 24,
    fontWeight: "600",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#3e8cff",
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontSize: 19,
    fontWeight: "600",
    color: "#fff",
  },
  status: {
    fontSize: 13,
    color: "#3e8cff",
    marginTop: 2,
  },
  messagesList: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexGrow: 1,
    justifyContent: "flex-end",
  },
  messageContainer: {
    maxWidth: "75%",
    marginBottom: 14,
    borderRadius: 16,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 2,
    elevation: 1,
  },
  myMessage: {
    backgroundColor: "#3e8cff",
    alignSelf: "flex-end",
  },
  friendMessage: {
    backgroundColor: "#232323",
    alignSelf: "flex-start",
  },
  messageText: {
    color: "#fff",
    fontSize: 16,
  },
  messageTime: {
    color: "#ccc",
    fontSize: 11,
    marginTop: 2,
    alignSelf: "flex-end",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#232323",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#222",
  },
  input: {
    flex: 1,
    backgroundColor: "#181818",
    color: "#fff",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#333",
  },
  sendButton: {
    backgroundColor: "#3e8cff",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  sendButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});