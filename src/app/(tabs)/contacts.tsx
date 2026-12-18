
import { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import ContactCard from '@/components/ContactCard';

type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

const CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '08012345678',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '08023456789',
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'michael@example.com',
    phone: '08034567890',
  },
  {
    id: '4',
    name: 'Grace Williams',
    email: 'grace@example.com',
    phone: '08045678901',
  },
  {
    id: '5',
    name: 'David Smith',
    email: 'david@example.com',
    phone: '08056789012',
  },
  {
    id: '6',
    name: 'Esther James',
    email: 'esther@example.com',
    phone: '08067890123',
  },
  {
    id: '7',
    name: 'Daniel Wilson',
    email: 'daniel@example.com',
    phone: '08078901234',
  },
  {
    id: '8',
    name: 'Mary Adams',
    email: 'mary@example.com',
    phone: '08089012345',
  },
  {
    id: '9',
    name: 'Peter Anderson',
    email: 'peter@example.com',
    phone: '08090123456',
  },
  {
    id: '10',
    name: 'Linda Thomas',
    email: 'linda@example.com',
    phone: '08091234567',
  },
  {
    id: '11',
    name: 'Samuel Okoro',
    email: 'samuel@example.com',
    phone: '08092345678',
  }
];

export default function ContactsScreen() {
  const [search, setSearch] = useState('');

  const filteredContacts = useMemo(() => {
    return CONTACTS.filter((contact) => {
      const searchText = search.toLowerCase().trim();

      return (
        contact.name.toLowerCase().includes(searchText) ||
        contact.email.toLowerCase().includes(searchText) ||
        contact.phone.includes(searchText)
      );
    });
  }, [search]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Contacts</Text>

      <Text style={styles.subtitle}>
        Manage and search your contacts
      </Text>
      <Text style={styles.subtitle}>
        Total Contacts: {filteredContacts.length}
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by name, email or phone..."
        placeholderTextColor="#94A3B8"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredContacts}
        renderItem={({ item }) => (
          <ContactCard
            name={item.name}
            email={item.email}
            phone={item.phone}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No contacts found.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingTop: 55,
    paddingHorizontal: 20,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    color: '#0F172A',
    padding: 14,
    borderRadius: 10,
    fontSize: 14,
    marginBottom: 20,
  },
  listContent: {
    paddingBottom: 30,
  },
  emptyText: {
    color: '#CBD5E1',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
  },
});
