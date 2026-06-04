import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from "./styles/see-note.styles";
import { Ionicons } from '@expo/vector-icons';

export default function SeeNote() {
  const router = useRouter();
  const { noteId } = useLocalSearchParams();
  
  const [note, setNote] = useState({ title: '', content: '' });

  useEffect(() => {
    if (noteId) {
      fetchNote();
    }
  }, [noteId]);

  const fetchNote = async () => {
    const { data, error } = await supabase
      .from('notas')
      .select('*')
      .eq('id', noteId)
      .single();

    if (error) {
      console.error('Error loading note:', error.message);
    } else {
      setNote(data);
    }
  };

  

  return (
    <View style={styles.container}>
      <View style={styles.header}>
  <View style={styles.logoContainer}>
    <Ionicons name="document-text-outline" size={28} color="#fff" />
    <Text style={styles.headerText}>ScanNote</Text>
  </View>
</View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.noteTitleDisplay}>{note.title || 'Note Name'}</Text>

        <View style={styles.contentCard}>
          <Text style={styles.contentText}>
            {note.content || 'This is the text detected'}
          </Text>
        </View>

      </ScrollView>

     <View style={styles.footerSticky}>
  <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
    <Text style={styles.backButtonText}>Back</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.seeNotesButton}
    onPress={() =>
      router.push({
        pathname: '/edit-note',
        params: { noteId }
      })
    }
  >
    <Text style={styles.seeNotesButtonText}>Edit</Text>
  </TouchableOpacity>
</View>
    </View>
  );
}