package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"

	"github.com/JDGarner/granola-store/server/internal/handlers/errors"
)

func bindAndValidate(c echo.Context, params any) error {
	if err := c.Bind(params); err != nil {
		return httpError(http.StatusBadRequest, errors.InvalidRequestBody, err)
	}

	if err := c.Validate(params); err != nil {
		return httpError(http.StatusBadRequest, errors.Validation, err)
	}

	return nil
}

func httpError(code int, message string, err error) *echo.HTTPError {
	// Call SetInternal to ensure the internal error doesn't get lost so it can be logged
	return echo.NewHTTPError(code, message).SetInternal(err)
}
