import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme/colors';
import { MessageCircle, Phone, Send, Search } from 'lucide-react-native';

const mockConversations = [
  { id: '1', name: 'Juan Pérez', phone: '+52 555-0101', lastMessage: '¿Cuándo estará listo mi carro?', unread: 2, timestamp: '10:30' },
  { id: '2', name: 'María López', phone: '+52 555-0102', lastMessage: 'Gracias por la atención', unread: 0, timestamp: 'Ayer' },
  { id: '3', name: 'Carlos Ruiz', phone: '+52 555-0103', lastMessage: 'Voy en camino', unread: 1, timestamp: '09:15' },
];

export function WhatsAppScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  const filtered = mockConversations.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  if (selectedChat) {
    const chat = mockConversations.find(c => c.id === selectedChat);
    if (chat) return <ChatView chat={chat} onBack={() => setSelectedChat(null)} />;
  }

  const renderItem = ({ item }: { item: typeof mockConversations[0] }) => (
    <TouchableOpacity onPress={() => setSelectedChat(item.id)} activeOpacity={0.7}>
      <Card style={styles.itemCard}>
        <View style={styles.itemRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.name[0]}</Text>
          </View>
          <View style={styles.itemInfo}>
            <View style={styles.itemHeader}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.timestamp}>{item.timestamp}</Text>
            </View>
            <View style={styles.itemFooter}>
              <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
              {item.unread > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{item.unread}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>WhatsApp</Text>
      </View>
      <View style={styles.searchContainer}>
        <Search size={18} color={colors.onDarkMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar conversación..."
          placeholderTextColor={colors.onDarkFaint}
          value={search}
          onChangeText={setSearch}
        />
      </View>
      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState icon={MessageCircle} title="Sin conversaciones" subtitle="Inicia una conversación" />
        }
      />
    </SafeAreaView>
  );
}

function ChatView({ chat, onBack }: { chat: typeof mockConversations[0]; onBack: () => void }) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hola, ¿en qué puedo ayudarte?', sent: false, time: '10:00' },
    { id: '2', text: chat.lastMessage, sent: true, time: chat.timestamp },
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), text: message, sent: true, time: 'Ahora' }]);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.chatName}>{chat.name}</Text>
          <Text style={styles.chatPhone}>{chat.phone}</Text>
        </View>
        <Phone size={20} color={colors.lime} />
      </View>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.sent ? styles.sent : styles.received]}>
            <Text style={[styles.messageText, item.sent ? styles.sentText : styles.receivedText]}>{item.text}</Text>
            <Text style={styles.messageTime}>{item.time}</Text>
          </View>
        )}
        contentContainerStyle={styles.messagesList}
      />
      <View style={styles.inputBar}>
        <TextInput
          style={styles.chatInput}
          placeholder="Escribe un mensaje..."
          placeholderTextColor={colors.onDarkFaint}
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Send size={20} color={colors.onDark} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: colors.hairlineViolet },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.onDark },
  searchContainer: { flexDirection: 'row', alignItems: 'center', margin: 16, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.surface, borderRadius: 8, borderWidth: 1, borderColor: colors.hairlineViolet },
  searchInput: { flex: 1, marginLeft: 8, color: colors.onDark, fontSize: 14 },
  list: { padding: 16, gap: 12 },
  separator: { height: 8 },
  itemCard: { padding: 14 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primaryDeep, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 18, fontWeight: '700', color: colors.onDark },
  itemInfo: { flex: 1 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  name: { fontSize: 16, fontWeight: '600', color: colors.onDark },
  timestamp: { fontSize: 12, color: colors.onDarkMuted },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastMessage: { fontSize: 14, color: colors.onDarkMuted, flex: 1 },
  unreadBadge: { backgroundColor: colors.lime, borderRadius: 12, minWidth: 22, height: 22, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  unreadText: { fontSize: 12, fontWeight: '700', color: colors.background },
  chatHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderBottomWidth: 1, borderBottomColor: colors.hairlineViolet },
  backButton: { fontSize: 24, color: colors.onDark },
  chatName: { fontSize: 16, fontWeight: '600', color: colors.onDark },
  chatPhone: { fontSize: 12, color: colors.onDarkMuted },
  messagesList: { padding: 16, gap: 8 },
  messageBubble: { maxWidth: '80%', padding: 12, borderRadius: 12 },
  sent: { backgroundColor: colors.primaryDeep, alignSelf: 'flex-end' },
  received: { backgroundColor: colors.surface, alignSelf: 'flex-start' },
  messageText: { fontSize: 14 },
  sentText: { color: colors.onDark },
  receivedText: { color: colors.onDark },
  messageTime: { fontSize: 10, color: colors.onDarkMuted, marginTop: 4, textAlign: 'right' },
  inputBar: { flexDirection: 'row', alignItems: 'center', padding: 12, borderTopWidth: 1, borderTopColor: colors.hairlineViolet, gap: 8 },
  chatInput: { flex: 1, backgroundColor: colors.surface, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, color: colors.onDark, borderWidth: 1, borderColor: colors.hairlineViolet },
  sendButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
});
