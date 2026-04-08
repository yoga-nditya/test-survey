package routes

import (
	"survey-app/controllers"
	"survey-app/middlewares"

	"github.com/gofiber/fiber/v2"
)

func Setup(app *fiber.App) {
	api := app.Group("/api")

	auth := api.Group("/auth")
	auth.Post("/register", controllers.Register)
	auth.Post("/login", controllers.Login)

	survey := api.Group("/surveys")
	survey.Get("/", middlewares.IsAuthenticated, controllers.GetSurveys)
	survey.Post("/", middlewares.IsAuthenticated, controllers.CreateSurvey)
	survey.Get("/:slug", controllers.GetSurveyBySlug)
	
	survey.Get("/:slug/responses", middlewares.IsAuthenticated, controllers.GetSurveyResponses)
	survey.Post("/:slug/responses", middlewares.OptionalAuth, controllers.SubmitResponse)
}
