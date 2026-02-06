package main

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"learning-app-mobile-bna/Backend/controller"
	"learning-app-mobile-bna/Backend/initializers"

	"github.com/gin-contrib/cors"
)

func init() {
	initializers.LoadEnvs()
	initializers.ConnectDB()
}

func main() {
	// Create a Gin router with default middleware (logger and recovery)
	router := gin.Default()

	router.Use(gin.Logger())
	router.Use(cors.Default())

	// Define a simple GET endpoint
	router.GET("/ping", func(c *gin.Context) {
		// Return JSON response
		c.JSON(http.StatusOK, gin.H{
			"message": "pong",
		})
	})

	router.GET("/users", controller.GetUsers)

	// Languages routes
	router.POST("/languages", controller.CreateLanguage)

	// Auth routes
	router.POST("/auth/login", controller.Login)
	router.POST("/auth/register", controller.CreateUser)

	// Words routes
	router.GET("/words", controller.GetWords)
	router.POST("/words", controller.CreateWord)
	router.PUT("/words/:id", controller.UpdateWord)
	router.DELETE("/words/:id", controller.DeleteWord)

	// Lists routes
	router.GET("/lists", controller.GetLists)
	router.POST("/lists", controller.CreateList)
	router.PUT("/lists/:id", controller.UpdateList)
	router.DELETE("/lists/:id", controller.DeleteList)

	// Start server on port 8080 (default)
	// Server will listen on 0.0.0.0:8080 (localhost:8080 on Windows)
	router.Run()
}
