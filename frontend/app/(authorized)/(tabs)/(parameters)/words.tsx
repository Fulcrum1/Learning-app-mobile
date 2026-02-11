import { useEffect, useState } from "react";
import { View, StyleSheet, FlatList, Alert } from "react-native";
import { useLanguage } from "@/providers/language-provider";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { Pen, Trash2, Plus } from "lucide-react-native";

import { Card, CardContent } from "@/components/ui/card";

import { useColor } from "@/hooks/useColor";
import { secureFetch } from "@/lib/api/secure-fetch";
import { ModalWord } from "@/components/Words/modal-word";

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
    const response = await secureFetch("/words?language=" + language, {
      method: "GET",
    });
    const data = response.data;
    setWords(data);
  };

  useEffect(() => {
    getWords();
  }, [language]);

  const deleteWord = async (id: string) => {
    await secureFetch("/words/" + id, {
      method: "DELETE",
    });
    getWords();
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
          <ModalWord type="edit" word={item} />
          <Button
            size="icon"
            variant="destructive"
            icon={Trash2}
            onPress={() => deleteWord(item.id)}
          />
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
      <ModalWord type="add" />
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

