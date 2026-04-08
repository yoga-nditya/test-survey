package controllers

import (
	"survey-app/database"
	"survey-app/models"

	"github.com/gofiber/fiber/v2"
)

func GetSurveys(c *fiber.Ctx) error {
	var surveys []models.Survey
	database.DB.Preload("CreatedBy").Find(&surveys)
	return c.JSON(surveys)
}

func CreateSurvey(c *fiber.Ctx) error {
	var data map[string]string

	if err := c.BodyParser(&data); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid body"})
	}

	userId := c.Locals("user_id").(float64)

	survey := models.Survey{
		Slug:           data["slug"],
		Title:          data["title"],
		JSONDefinition: data["json_definition"],
		CreatedByID:    uint(userId),
	}

    var existing models.Survey
	database.DB.Where("slug = ?", data["slug"]).First(&existing)
    
    if existing.ID != 0 {
		if existing.CreatedByID != uint(userId) {
			return c.Status(403).JSON(fiber.Map{"error": "Forbidden"})
		}
        existing.Title = data["title"]
        existing.JSONDefinition = data["json_definition"]
        database.DB.Save(&existing)
        return c.JSON(existing)
    }

	if err := database.DB.Create(&survey).Error; err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Failed to create survey", "details": err.Error()})
	}

	return c.JSON(survey)
}

func GetSurveyBySlug(c *fiber.Ctx) error {
	slug := c.Params("slug")
	var survey models.Survey

	database.DB.Where("slug = ?", slug).First(&survey)

	if survey.ID == 0 {
		return c.Status(404).JSON(fiber.Map{"error": "Survey not found"})
	}

	return c.JSON(survey)
}
