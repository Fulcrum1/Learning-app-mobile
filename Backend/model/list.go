package model

type List struct {
	ID         uint   `json:"id"`
	Name       string `json:"name"`
	UserID     uint   `json:"user_id"`
	LanguageID uint   `json:"language_id"`
}
