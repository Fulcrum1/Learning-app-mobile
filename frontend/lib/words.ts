import { secureFetch } from "./api/secure-fetch";

export const getWords = async (language: string) => {
  const response = await secureFetch(`/words?language=${language}`);
  const data = response.data;
  return data;
};

export const getWordsCount = async (language: string) => {
  const response = await secureFetch(`/words/count?language=${language}`);
  const data = response.count;
  return data;
};
