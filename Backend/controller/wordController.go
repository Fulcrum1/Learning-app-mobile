package controller

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"learning-app-mobile-bna/Backend/initializers"
	"learning-app-mobile-bna/Backend/model"
)

type Word struct {
	ID          uint   `json:"id"`
	Name        string `json:"name"`
	Translation string `json:"translation"`
}

type CreateWordRequest struct {
	Word        string `json:"word" binding:"required"`
	Translation string `json:"translation" binding:"required"`
	Language    string `json:"language" binding:"required"`
}

// Get all words from user in specific language
func GetWords(c *gin.Context) {
	var words []model.Word
	language := GetLanguageId(c.Query("language"))

	if language == 0 {
		initializers.DB.Find(&words)
	} else {
		initializers.DB.Where("language_id = ?", language).Find(&words)
	}

	c.JSON(http.StatusOK, gin.H{
		"data": words,
	})
}

// Create a new word for user in specific language
func CreateWord(c *gin.Context) {
	var req CreateWordRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{
			"error": err.Error(),
		})
		return
	}

	if req.Word == "" || req.Translation == "" {
		c.JSON(400, gin.H{
			"error": "Le mot et sa traduction sont obligatoires",
		})
		return
	}

	// ----------------- TODO: Vérification de l'authentification utilisateur -----------------
	// authenticatedUser, exists := c.Get("authenticatedUser")
	// if !exists || authenticatedUser != user {
	// 	c.JSON(401, gin.H{
	// 		"error": "Utilisateur non authentifié ou non autorisé",
	// 	})
	// 	return
	// }

	// Vérifier que la langue existe
	languageId := GetLanguageId(req.Language)
	if languageId == 0 {
		c.JSON(400, gin.H{
			"error": "Langue non supportée",
		})
		return
	}

	// 5. Vérifier que le mot n'existe pas déjà
	// (Supposons une fonction checkWordExists qui interroge la DB)
	exists, err := checkWordExists(req.Word, languageId)
	if err != nil {
		c.JSON(500, gin.H{
			"error": "Erreur lors de la vérification du mot",
		})
		return
	}
	if exists {
		c.JSON(409, gin.H{
			"error": "Ce mot existe déjà dans votre vocabulaire",
		})
		return
	}

	// 6. Ajouter le mot à la base de données
	wordID, err := AddWordToDatabase(req.Word, req.Translation, languageId)
	if err != nil {
		c.JSON(500, gin.H{
			"error": "Erreur lors de l'ajout du mot",
		})
		return
	}

	// // 8. Ajouter le mot à la liste "complete-list"
	// err = addWordToList(user, wordID, "complete-list")
	// if err != nil {
	// 	c.JSON(500, gin.H{
	// 		"error": "Erreur lors de l'ajout à la liste complète",
	// 	})
	// 	return
	// }

	// // 9. Ajouter le mot à la liste "unknown-list"
	// err = addWordToList(user, wordID, "unknown-list")
	// if err != nil {
	// 	c.JSON(500, gin.H{
	// 		"error": "Erreur lors de l'ajout à la liste des mots inconnus",
	// 	})
	// 	return
	// }

	// // 10. Initialiser la progression du mot (wordProgress)
	// err = initializeWordProgress(user, wordID)
	// if err != nil {
	// 	c.JSON(500, gin.H{
	// 		"error": "Erreur lors de l'initialisation de la progression",
	// 	})
	// 	return
	// }

	// 11. Réponse de succès
	c.JSON(201, gin.H{
		"message":     "Mot créé avec succès",
		"word_id":     wordID,
		"word":        req.Word,
		"translation": req.Translation,
	})
}

// Update a word for user in specific language
func UpdateWord(c *gin.Context) {

	c.JSON(200, gin.H{
		"message": "UpdateWord",
	})
}

// Delete a word for user in specific language
func DeleteWord(c *gin.Context) {

	c.JSON(200, gin.H{
		"message": "DeleteWord",
	})
}

func GetCountWords(c *gin.Context) {
	var count int64

	languageId := GetLanguageId(c.Query("language"))

	if languageId == 0 {
		c.JSON(400, gin.H{
			"error": "Language not found",
		})
		return
	}

	initializers.DB.Model(&model.Word{}).Where("language_id = ?", languageId).Count(&count)

	c.JSON(200, gin.H{
		"count": count,
	})
}

// ------------------------------------------------------------------------------------------
// ------------------------------------ Utils Functions ------------------------------------
// ------------------------------------------------------------------------------------------

func checkWordExists(word string, languageId uint) (bool, error) {
	var wordExists model.Word
	initializers.DB.Where("word = ? AND language_id = ?", word, languageId).First(&wordExists)

	return wordExists.ID != 0, nil
}

// func getLanguageId(langague string) uint {
// 	var language model.Language
// 	initializers.DB.Where("LOWER(code) = LOWER(?)", langague).First(&language)
// 	return language.ID
// }

func AddWordToDatabase(word string, translation string, language uint) (uint, error) {
	var wordAdd model.Word

	wordAdd.Word = word
	wordAdd.Translation = translation
	wordAdd.LanguageID = language

	initializers.DB.Create(&wordAdd)

	return wordAdd.ID, nil
}

// func addWordToList(c *gin.Context) {

// }
// func initializeWordProgress(c *gin.Context) {

// }
