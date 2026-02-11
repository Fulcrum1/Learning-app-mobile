package main

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"learning-app-mobile-bna/Backend/controller"
	"learning-app-mobile-bna/Backend/initializers"
	"learning-app-mobile-bna/Backend/middleware"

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

	// Auth routes
	router.POST("/auth/login", controller.Login)
	router.POST("/auth/register", controller.CreateUser)

	protected := router.Group("/api")
	protected.Use(middleware.AuthenticateMiddleware)

	protected.GET("/users", controller.GetUsers)

	// Languages routes
	protected.POST("/languages", controller.CreateLanguage)

	// Words routes
	protected.GET("/words", controller.GetWords)
	protected.GET("/words/count", controller.GetCountWords)
	protected.POST("/words", controller.CreateWord)
	protected.PUT("/words/:id", controller.UpdateWord)
	protected.DELETE("/words/:id", controller.DeleteWord)

	// Lists routes
	protected.GET("/lists", controller.GetLists)
	protected.POST("/lists", controller.CreateList)
	protected.PUT("/lists/:id", controller.UpdateList)
	protected.DELETE("/lists/:id", controller.DeleteList)
	protected.PUT("/review-end/:id", controller.ReviewEnd)

	// WordProgress routes
	protected.POST("/word-progress", controller.AddWordProgress)
	protected.PUT("/word-progress/:id", controller.UpdateWordProgress)

	// Start server on port 8080 (default)
	// Server will listen on 0.0.0.0:8080 (localhost:8080 on Windows)
	router.Run()
}
