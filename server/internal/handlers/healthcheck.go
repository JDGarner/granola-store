package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"
)

func (h *Handlers) HealthCheck(e echo.Context) error {
	return e.JSON(http.StatusOK, map[string]string{
		"status": "ok",
	})
}
