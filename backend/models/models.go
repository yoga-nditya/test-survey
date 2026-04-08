package models

import (
	"time"
)

type User struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	Username  string    `json:"username" gorm:"unique;not null"`
	Email     string    `json:"email" gorm:"unique;not null"`
	Password  string    `json:"-" gorm:"not null"`
	CreatedAt time.Time `json:"created_at"`
}

type Survey struct {
	ID             uint      `json:"id" gorm:"primaryKey"`
	Slug           string    `json:"slug" gorm:"unique;not null"`
	Title          string    `json:"title" gorm:"not null"`
	JSONDefinition string    `json:"json_definition" gorm:"type:longtext"`
	CreatedByID    uint      `json:"created_by_id"`
	CreatedBy      User      `json:"created_by" gorm:"foreignKey:CreatedByID"`
	CreatedAt      time.Time `json:"created_at"`
}

type Response struct {
	ID             uint      `json:"id" gorm:"primaryKey"`
	SurveyID       uint      `json:"survey_id"`
	Survey         Survey    `json:"-" gorm:"foreignKey:SurveyID"`
	UserID         *uint     `json:"user_id"`
	User           User      `json:"user" gorm:"foreignKey:UserID"`
	RespondentName *string   `json:"respondent_name"`
	IsAnonymous    bool      `json:"is_anonymous" gorm:"default:false"`
	JSONAnswers    string    `json:"json_answers" gorm:"type:longtext"`
	CreatedAt      time.Time `json:"created_at"`
}
