package server

import (
	"github.com/labstack/echo/v4"

	"github.com/JDGarner/granola-store/server/internal/handlers"
)

func RegisterCheckoutRoutes(public *echo.Group, h *handlers.Handlers) {
	public.POST("/checkout", h.CreateCheckoutSession)
}
