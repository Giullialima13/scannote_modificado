import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from './styles/index.styles';
import { Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';

export default function Home() {
  const router = useRouter();
  const [notes, setNotes] = useState([]);
  const [notebooks, setNotebooks] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const [notesRes, notebooksRes] = await Promise.all([
      supabase.from('notas').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('notebooks').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
    ]);

    setNotes(notesRes.data || []);
    setNotebooks(notebooksRes.data || []);
    setLoading(false);
  };

  const handleDeleteNote = async (noteId) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.from('notas').delete().eq('id', noteId);

            if (error) {
              Alert.alert('Error', 'Could not delete the note.');
            } else {
              
              fetchData();
            }
          },
        },
      ]
    );
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await supabase.auth.signOut();
            router.replace('/login');
          },
        },
      ]
    );
  };

  const renderRightActions = (noteId) => (
  <TouchableOpacity
    style={styles.deleteSwipeAction}
    onPress={() => handleDeleteNote(noteId)}
  >
    <Text style={styles.deleteSwipeText}>Delete</Text>
  </TouchableOpacity>
);

  return (
    
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <View style={styles.header}>
  <View style={styles.logoContainer}>
    <Image
  source={require('../assets/images/ScanNote-logo-removebg-preview.png')}
  style={styles.logoImage}
/>
  </View>

    <View style={styles.headerActions}>
      <TouchableOpacity
        style={styles.headerIconButton}
        onPress={() => router.push("/profile")}
      >
        <Ionicons name="person-circle-outline" size={28} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.headerIconButton}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2544AD" style={styles.loading} />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>

          <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>

          <View style={styles.quickActionsContainer}>
            <TouchableOpacity
              onPress={() => router.push('/new-note')}
              style={styles.quickActionCard}
            >
              <Text style={styles.quickActionEmoji}>✦</Text>
              <Text style={styles.quickActionText} numberOfLines={1}>New Note</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/camera')}
              style={styles.quickActionCard}
            >
              <Text style={styles.quickActionEmoji}>⌖</Text>
              <Text style={styles.quickActionText} numberOfLines={1}>Scan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/new-notebook')}
              style={styles.quickActionCard}
            >
              <Text style={styles.quickActionEmoji}>⧉</Text>
              <Text style={styles.quickActionText} numberOfLines={1}>New Notebook</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>NOTEBOOKS</Text>
            <TouchableOpacity onPress={() => router.push('/notebooks')}>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          {notebooks.length === 0 ? (
            <Text style={styles.emptyText}>
              You don't have any notebooks yet.
            </Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.notebooksScroll}>
              {notebooks.map((nb) => (
                <TouchableOpacity
                  key={nb.id}
                  onPress={() => router.push({ pathname: '/notes', params: { notebookId: nb.id, notebookName: nb.name } })}
                  style={styles.notebookCard}
                >
                  <Text style={styles.notebookEmoji}>⧉</Text>
                  <Text style={styles.notebookTitle} numberOfLines={1}>
                    {nb.name}
                  </Text>
                 
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>RECENT NOTES</Text>
          <Text style={styles.swipeHint}>Swipe to delete</Text>
          </View>

          {notes.length === 0 ? (
            <Text style={styles.emptyText}>
              You don't have any notes yet.
            </Text>
          ) : (
            notes.map((note) => (
            <Swipeable
              key={note.id}
              renderRightActions={() => renderRightActions(note.id)}
            >
              <TouchableOpacity
                onPress={() => router.push({ pathname: '/edit-note', params: { noteId: note.id } })}
                style={[
                  styles.noteCard,
                  styles.noteCardDefault
                ]}
              >
                <Text style={styles.noteTitle}>
                  {note.title}
                </Text>

                <Text style={styles.noteContent} numberOfLines={2}>
                  {note.content}
                </Text>
              </TouchableOpacity>
            </Swipeable>
          ))
          )}

        </ScrollView>
      )}

      

    </View>
  );
}