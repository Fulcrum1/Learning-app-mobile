package model

type Word struct {
	ID          uint   `json:"id"`
	Word        string `json:"word"`
	Translation string `json:"translation"`
	LanguageID  uint   `json:"language_id"`
}
