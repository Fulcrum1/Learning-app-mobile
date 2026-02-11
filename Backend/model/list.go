package model

import "time"

type List struct {
	ID         uint      `json:"id"`
	Name       string    `json:"name"`
	UserID     uint      `json:"user_id"`
	LanguageID uint      `json:"language_id"`
	DateReview time.Time `json:"date_review"`
	CountWords uint      `json:"count_words"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}
