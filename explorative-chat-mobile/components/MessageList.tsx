import { ScrollView, View, Text, StyleSheet } from 'react-native';
import type { Message } from '../types';

interface MessageListProps {
  messages: Message[];
  isStreaming?: boolean;
  streamingContent?: string;
}

export function MessageList({
  messages,
  isStreaming = false,
  streamingContent = '',
}: MessageListProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {messages.length === 0 && !isStreaming && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Start a Conversation</Text>
          <Text style={styles.emptySubtitle}>Type a message below to begin</Text>
        </View>
      )}

      {messages.map((message) => (
        <View key={message.id} style={styles.messageContainer}>
          <View style={[
            styles.messageIcon,
            message.role === 'assistant' ? styles.assistantIcon : styles.userIcon
          ]}>
            <Text style={styles.iconText}>
              {message.role === 'assistant' ? '🤖' : '👤'}
            </Text>
          </View>
          <View style={styles.messageContent}>
            <Text style={styles.messageText}>{message.content}</Text>
          </View>
        </View>
      ))}

      {isStreaming && (
        <View style={styles.messageContainer}>
          <View style={[styles.messageIcon, styles.assistantIcon]}>
            <Text style={styles.iconText}>🤖</Text>
          </View>
          <View style={styles.messageContent}>
            <Text style={styles.streamingText}>
              {streamingContent}
              <Text style={styles.cursor}>▊</Text>
            </Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 120,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#888',
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  messageIcon: {
    width: 32,
    height: 32,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  assistantIcon: {
    backgroundColor: '#1a1a1a',
    borderColor: '#333',
  },
  userIcon: {
    backgroundColor: '#1a1a1a',
    borderColor: '#333',
  },
  iconText: {
    fontSize: 16,
  },
  messageContent: {
    flex: 1,
    paddingTop: 4,
  },
  messageText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
  },
  streamingText: {
    fontSize: 16,
    color: '#ccc',
    lineHeight: 24,
  },
  cursor: {
    color: '#888',
  },
});
