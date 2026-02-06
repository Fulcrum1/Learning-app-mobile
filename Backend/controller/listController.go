package controller

import "github.com/gin-gonic/gin"

func GetLists(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "Get lists",
	})
}

func CreateList(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "Create list",
	})
}

func UpdateList(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "Update list",
	})
}

func DeleteList(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "Delete list",
	})
}
