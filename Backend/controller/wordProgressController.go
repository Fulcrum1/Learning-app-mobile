package controller

import (
	"learning-app-mobile-bna/Backend/initializers"
	"learning-app-mobile-bna/Backend/model"

	"github.com/gin-gonic/gin"
)

type AddWordProgressRequest struct {
	WordId uint `json:"word_id"`
	UserId uint `json:"user_id"`
}

type UpdateWordProgressRequest struct {
	WordId uint `json:"word_id"`
	UserId uint `json:"user_id"`
	Review bool `json:"review"`
	Score  uint `json:"score"`
}

func AddWordProgress(c *gin.Context) {
	var req AddWordProgressRequest
	AddWordProgressToDatabase(req.WordId, req.UserId)
}

func AddWordProgressToDatabase(wordId uint, userId uint) {
	var wordProgress model.WordProgress
	initializers.DB.Create(&wordProgress)
}

func UpdateWordProgress(c *gin.Context) {
	var req UpdateWordProgressRequest
	UpdateWordProgressToDatabase(req.WordId, req.UserId, req.Review, req.Score)
}

func UpdateWordProgressToDatabase(wordId uint, userId uint, review bool, score uint) {
	var wordProgress model.WordProgress
	wordProgress.WordID = wordId
	wordProgress.UserID = userId
	wordProgress.Review = review
	wordProgress.Score += score

	initializers.DB.Create(&wordProgress)
}
