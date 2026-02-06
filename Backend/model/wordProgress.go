package model

type WordProgress struct {
	ID     uint   `json:"id"`
	UserID uint   `json:"user_id"`
	WordID uint   `json:"word_id"`
	Status string `json:"status"`
}
