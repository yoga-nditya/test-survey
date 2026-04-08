package controllers

import (
	"survey-app/database"
	"survey-app/models"

	"github.com/gofiber/fiber/v2"
)

func SubmitResponse(c *fiber.Ctx) error {
	slug := c.Params("slug")

	var survey models.Survey
	database.DB.Where("slug = ?", slug).First(&survey)

	if survey.ID == 0 {
		return c.Status(404).JSON(fiber.Map{"error": "Survey not found"})
	}

	var data map[string]interface{}
	if err := c.BodyParser(&data); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid body"})
	}

	response := models.Response{
		SurveyID:    survey.ID,
		JSONAnswers: data["json_answers"].(string),
	}

	if data["respondent_name"] != nil && data["respondent_name"].(string) != "" {
		name := data["respondent_name"].(string)
		response.RespondentName = &name
	} else if c.Locals("user_id") != nil {
		userIdFloat := c.Locals("user_id").(float64)
		userIdUint := uint(userIdFloat)
		response.UserID = &userIdUint
	} else {
		response.IsAnonymous = true
	}

	if err := database.DB.Create(&response).Error; err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Failed to submit response"})
	}

	return c.JSON(response)
}

func GetSurveyResponses(c *fiber.Ctx) error {
	slug := c.Params("slug")

	var survey models.Survey
	database.DB.Where("slug = ?", slug).First(&survey)

	if survey.ID == 0 {
		return c.Status(404).JSON(fiber.Map{"error": "Survey not found"})
	}

	var responses []models.Response
	database.DB.Preload("User").Where("survey_id = ?", survey.ID).Find(&responses)

	return c.JSON(responses)
}
