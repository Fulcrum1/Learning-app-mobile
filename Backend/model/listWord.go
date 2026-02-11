package model

type ListWord struct {
	ID     uint `json:"id"`
	ListID uint `json:"list_id"`
	WordID uint `json:"word_id"`
	Review bool `json:"review"`
}
