package middleware

import (
	"errors"
	"log/slog"
	"net/http"
	"strings"
	"time"

	"github.com/labstack/echo/v4"

	"github.com/JDGarner/granola-store/server/internal/config"
)

func Logging(next echo.HandlerFunc) echo.HandlerFunc {
	return func(c echo.Context) error {
		start := time.Now()
		req := c.Request()

		err := next(c)

		latency := time.Since(start)

		status := responseStatus(c, err)

		// Ignore 404s for paths outside the API prefix (e.g. favicon.ico)
		if status == http.StatusNotFound && !strings.HasPrefix(req.URL.Path, "/"+config.APIVersion) {
			return err
		}

		attrs := []any{
			slog.String("method", req.Method),
			slog.String("path", req.URL.Path),
			slog.Int("status", status),
			slog.Int64("latency_ms", latency.Milliseconds()),
			slog.String("ip", c.RealIP()),
		}

		if err != nil {
			attrs = append(attrs, slog.Any("error", err))
			slog.ErrorContext(req.Context(), "request", attrs...)
		} else {
			slog.DebugContext(req.Context(), "request", attrs...)
		}

		return err
	}
}

// responseStatus returns the HTTP status code for a completed request.
// echo writes the response after middleware runs, so c.Response().Status defaults to 200;
// when an error is present the status must be read from the error instead.
func responseStatus(c echo.Context, err error) int {
	if err != nil {
		var httpErr *echo.HTTPError
		if errors.As(err, &httpErr) {
			return httpErr.Code
		}
		return http.StatusInternalServerError
	}
	return c.Response().Status
}
