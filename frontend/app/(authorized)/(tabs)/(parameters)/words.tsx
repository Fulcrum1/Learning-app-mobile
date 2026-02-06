import { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";
import { useLanguage } from "@/providers/language-provider";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { Pen, Trash2, Plus } from "lucide-react-native";

import { Card, CardContent } from "@/components/ui/card";

import { useColor } from "@/hooks/useColor";
import { AddWord } from "@/components/Words/new-word";

interface Word {
  id: string;
  word: string;
  translation: string;
}

export default function WordsScreen() {
  const { language } = useLanguage();
  const primary = useColor("primary");
  const [words, setWords] = useState<Word[]>([]);

  const getWords = async () => {
    const response = await fetch(
      "http://192.168.21.6:8080/words?language=" + language,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const data = await response.json();
    setWords(data.data);
  };

  useEffect(() => {
    getWords();
  }, [language]);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingWord, setEditingWord] = useState<Word | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [translationInput, setTranslationInput] = useState("");

  const openAddModal = () => {
    setEditingWord(null);
    setWordInput("");
    setTranslationInput("");
    setModalVisible(true);
  };

  const openEditModal = (word: Word) => {
    setEditingWord(word);
    setWordInput(word.word);
    setTranslationInput(word.translation);
    setModalVisible(true);
  };

  const saveWord = () => {
    if (!wordInput.trim() || !translationInput.trim()) {
      Alert.alert("Error", "Please fill in both fields");
      return;
    }

    if (editingWord) {
      setWords(
        words.map((w) =>
          w.id === editingWord.id
            ? { ...w, word: wordInput, translation: translationInput }
            : w,
        ),
      );
    } else {
      const newWord: Word = {
        id: Date.now().toString(),
        word: wordInput,
        translation: translationInput,
      };
      setWords([...words, newWord]);
    }

    setModalVisible(false);
  };

  const deleteWord = (id: string) => {
    Alert.alert("Delete Word", "Are you sure you want to delete this word?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setWords(words.filter((w) => w.id !== id)),
      },
    ]);
  };

  const renderWord = ({ item }: { item: Word }) => (
    <Card style={styles.card}>
      <CardContent style={styles.cardContent}>
        <View>
          <Text style={styles.word} variant="body">
            {item.word}
          </Text>
          <Text style={styles.translation} variant="body">
            {item.translation}
          </Text>
        </View>
        <View style={styles.cardButton}>
          <Button size="icon" variant="outline" icon={Pen} />
          <Button size="icon" variant="destructive" icon={Trash2} />
        </View>
      </CardContent>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={words}
        renderItem={renderWord}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: primary }]}>
            No words yet. Add your first word!
          </Text>
        }
      />
      <AddWord />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardButton: {
    flexDirection: "row",
    gap: 12,
  },
  word: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  translation: {
    fontSize: 14,
  },
  list: {
    padding: 16,
    paddingBottom: 100, // Espace pour le bouton FAB
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
});