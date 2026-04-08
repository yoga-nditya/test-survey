package main

import (
	"log"
	"survey-app/database"
	"survey-app/models"
	"survey-app/routes"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/joho/godotenv"
)

func main() {
	godotenv.Load()

	database.ConnectDB()

	database.DB.AutoMigrate(&models.User{}, &models.Survey{}, &models.Response{})

	app := fiber.New()

	app.Use(cors.New(cors.Config{
		AllowOrigins:     "http://localhost:3001",
		AllowHeaders:     "Origin, Content-Type, Accept, Authorization",
	}))

	routes.Setup(app)

	log.Fatal(app.Listen(":8080"))
}
