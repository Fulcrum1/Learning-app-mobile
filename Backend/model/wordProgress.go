package model

import "time"

type WordProgress struct {
	ID        uint      `json:"id"`
	UserID    uint      `json:"user_id"`
	WordID    uint      `json:"word_id"`
	Score     uint      `json:"score" max:"100" min:"0"`
	Review    bool      `json:"review"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
