package testhelpers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/go-playground/validator/v10"
	"github.com/labstack/echo/v4"

	"github.com/JDGarner/granola-store/server/internal/config"
	"github.com/JDGarner/granola-store/server/internal/domain"
)

const (
	GetProductHandlerName            = "GetProduct"
	CreateCheckoutSessionHandlerName = "CreateCheckoutSession"
)

var Product = &domain.Product{
	Slug:  "banana-cinnamon",
	Name:  "Banana cinnamon granola",
	Size:  "400g",
	Price: 1400,
}

type customValidator struct {
	validator *validator.Validate
}

func (cv *customValidator) Validate(i any) error {
	return cv.validator.Struct(i)
}

func SetupEchoContext(t *testing.T, reqBody any, endpoint string) (echo.Context, *httptest.ResponseRecorder) {
	t.Helper()

	e := echo.New()
	e.Validator = &customValidator{validator: validator.New()}

	jsonBytes, err := json.Marshal(reqBody)
	if err != nil {
		t.Fatalf("failed to marshal reqBody: %v", err)
	}

	req := httptest.NewRequest(http.MethodPost, fmt.Sprintf("/%s/%s", config.APIVersion, endpoint), strings.NewReader(string(jsonBytes)))
	req.Header.Set(echo.HeaderContentType, echo.MIMEApplicationJSON)

	rec := httptest.NewRecorder()
	return e.NewContext(req, rec), rec
}

func AssertHTTPError(t *testing.T, err error, expectedCode int, expectedMsg string) {
	t.Helper()

	if err == nil {
		t.Fatal("expected error, got nil")
	}

	httpErr, ok := err.(*echo.HTTPError)
	if !ok {
		t.Fatalf("expected *echo.HTTPError, got %T", err)
	}

	if httpErr.Code != expectedCode {
		t.Errorf("expected status %d, got %d", expectedCode, httpErr.Code)
	}

	if httpErr.Message != expectedMsg {
		t.Errorf("expected message %q, got %v", expectedMsg, httpErr.Message)
	}
}

func AssertRepoCalls(t *testing.T, got, expected int, handlerName string) {
	t.Helper()

	if got != expected {
		t.Errorf("expected %d calls to %s, got %d", expected, handlerName, got)
	}
}
