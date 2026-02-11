export type AddMode = "single" | "bulk";

export type Word = {
  id: string;
  word: string;
  translation: string;
}

export type List = {
  id: string;
  name: string;
  language: string;
}