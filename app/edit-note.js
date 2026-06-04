import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from "./styles/edit-note.styles";
import { Ionicons } from '@expo/vector-icons';

export default function EditNote() {
  const router = useRouter();

  const {
    noteId,
    extractedText,
    currentText,
    currentTitle
  } = useLocalSearchParams();

  const [text, setText] = useState('');
  const [noteName, setNoteName] = useState('');

  useEffect(() => {
    if (noteId) {
      fetchNoteDetails();
    }
  }, [noteId]);

  useEffect(() => {
    if (currentTitle) {
      setNoteName(currentTitle);
    }

    if (extractedText) {
      if (currentText && currentText.trim() !== '') {
        setText(currentText + '\n\n' + extractedText);
      } else {
        setText(extractedText);
      }
    }
  }, [extractedText, currentText, currentTitle]);

  const fetchNoteDetails = async () => {
    const { data, error } = await supabase
      .from('notas')
      .select('*')
      .eq('id', noteId)
      .single();

    if (error) {
      console.error('Error loading note:', error.message);
    } else {
      setNoteName(data.title);
      setText(data.content);
    }
  };

  const handleUpdate = async () => {
    if (text.trim() === '') {
      Alert.alert('Attention', 'Note content cannot be empty.');
      return;
    }

    const { error } = await supabase
      .from('notas')
      .update({
        title: noteName.trim() || 'Untitled note',
        content: text.trim()
      })
      .eq('id', noteId);

    if (error) {
      Alert.alert('Error', 'Could not update the note.');
    } else {
      Alert.alert('Success', 'Note updated!');
      router.back();
    }
  };

  const handleDeleteText = () => {
    setText('');
  };

  const handleScan = () => {
    router.push({
      pathname: '/camera',
      params: {
        returnTo: 'edit-note',
        noteId,
        currentText: text,
        currentTitle: noteName
      }
    });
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
        <Text style={styles.subTitle}>Edit Note</Text>

        <View style={styles.noteNameContainer}>
          <TextInput
            style={styles.noteNameInput}
            placeholder="Note Name"
            placeholderTextColor="#94A3B8"
            value={noteName}
            onChangeText={setNoteName}
          />
        </View>

        <TouchableOpacity
          style={styles.scanButton}
          onPress={handleScan}
        >
          <Ionicons name="scan-outline" size={20} color="#fff" />
          <Text style={styles.scanButtonText}>Scan</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.textArea}
          multiline
          value={text}
          onChangeText={setText}
          placeholder="This is the text detected"
          placeholderTextColor="#94A3B8"
          textAlignVertical="top"
        />

        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteText}>
            <Text style={styles.deleteButtonText}>Delete Text</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footerSticky}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}