import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from "./styles/notes.styles";
import { Ionicons } from '@expo/vector-icons';

export default function Notes() {
  const router = useRouter();
  const { notebookId, notebookName } = useLocalSearchParams();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newNoteModal, setNewNoteModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchNotes();
    }, [notebookId])
  );

  const fetchNotes = async () => {
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('notas')
      .select('*')
      .eq('user_id', user.id)
      .eq('notebook_id', notebookId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading notes:', error.message);
    } else {
      setNotes(data || []);
    }

    setLoading(false);
  };

  const handleDeleteNote = async (noteId) => {
    Alert.alert(
      'Delete',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase
              .from('notas')
              .delete()
              .eq('id', noteId);

            if (error) {
              Alert.alert('Error', 'Could not delete the note.');
            } else {
              fetchNotes();
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="document-text-outline" size={28} color="#fff" />
          <Text style={styles.headerText}>ScanNote</Text>
        </View>
      </View>

      <Text style={styles.subTitle}>{notebookName || 'Notebook'}</Text>
      <Text style={styles.resumeText}>Notes</Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.gridContainer}>
          <View style={styles.tableContainer}>
            {loading ? null : notes.length === 0 ? (
              <Text style={styles.emptyMessage}>
                You don't have any notes yet.
              </Text>
            ) : (
              notes.map((note) => (
                <TouchableOpacity
                  key={note.id}
                  style={styles.tableRow}
                  onPress={() =>
                    router.push({
                      pathname: '/see-note',
                      params: { noteId: note.id }
                    })
                  }
                >
                  <Text style={styles.tableCellName} numberOfLines={1}>
                    {note.title}
                  </Text>

                  <TouchableOpacity
                    style={styles.tableButton}
                    onPress={() =>
                      router.push({
                        pathname: '/edit-note',
                        params: { noteId: note.id }
                      })
                    }
                  >
                    <Text style={styles.tableButtonText}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.tableDeleteButton}
                    onPress={() => handleDeleteNote(note.id)}
                  >
                    <Text style={styles.tableDeleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerSticky}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.newNoteButton}
          onPress={() => setNewNoteModal(true)}
        >
          <Text style={styles.newNoteButtonText}>New Note</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={newNoteModal}
        transparent
        animationType="fade"
        onRequestClose={() => setNewNoteModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Create New Note</Text>

            <TouchableOpacity
              style={styles.modalConfirmButton}
              onPress={() => {
                setNewNoteModal(false);
                router.push({
                  pathname: '/camera',
                  params: { notebookId, notebookName }
                });
              }}
            >
              <Text style={styles.modalConfirmText}>Scan Note</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalConfirmButton}
              onPress={() => {
                setNewNoteModal(false);
                router.push({
                  pathname: '/new-note',
                  params: { notebookId, notebookName }
                });
              }}
            >
              <Text style={styles.modalConfirmText}>Write Note</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setNewNoteModal(false)}
            >
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}