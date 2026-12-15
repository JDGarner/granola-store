package config

import (
	"errors"
	"fmt"
	"log/slog"
	"os"
	"slices"
	"strconv"
	"strings"

	"github.com/joho/godotenv"
)

const APIVersion = "v1"

type App struct {
	Port        string
	LogLevel    slog.Level
	Environment Environment
	ClientURLs  []string
	Payments    *Payments
}

type Environment string

const (
	EnvironmentDevelopment Environment = "development"
	EnvironmentProduction  Environment = "production"
	EnvironmentTest        Environment = "test"
)

var validEnvironments = []Environment{
	EnvironmentDevelopment,
	EnvironmentProduction,
	EnvironmentTest,
}

type Payments struct {
	SecretKey string
	// StoreURL is the front end's address, where customers are sent back to after checkout
	StoreURL string
	// Currency is the lowercase ISO code that product prices and the shipping rate are charged in
	Currency string
	// ShippingCountries are the two-letter ISO codes of the countries orders can be delivered to
	ShippingCountries []string
	// ShippingRate is a flat delivery charge in the currency's smallest unit (e.g. cents)
	ShippingRate int64
}

var logLevelMap = map[string]slog.Level{
	"debug": slog.LevelDebug,
	"info":  slog.LevelInfo,
	"warn":  slog.LevelWarn,
	"error": slog.LevelError,
}

func ParseEnv() (*App, error) {
	// Ignore error because in production there will be no .env file, env vars will be passed
	// in at runtime via docker run command/docker-compose
	_ = godotenv.Load()

	envVars := map[string]string{
		"SERVER_PORT":        "",
		"LOG_LEVEL":          "",
		"ENVIRONMENT":        "",
		"CLIENT_URLS":        "",
		"STORE_URL":          "",
		"STRIPE_SECRET_KEY":  "",
		"CURRENCY":           "",
		"SHIPPING_COUNTRIES": "",
		"SHIPPING_RATE":      "",
	}

	for key := range envVars {
		value := os.Getenv(key)
		if value == "" {
			return nil, fmt.Errorf("%s environment variable is not set", key)
		}
		envVars[key] = value
	}

	logLevel, ok := logLevelMap[envVars["LOG_LEVEL"]]
	if !ok {
		return nil, errors.New("LOG_LEVEL should be one of debug|info|warn|error")
	}

	environment := Environment(envVars["ENVIRONMENT"])
	if !slices.Contains(validEnvironments, environment) {
		return nil, errors.New("ENVIRONMENT should be one of development|production|test")
	}

	shippingRate, err := strconv.ParseInt(envVars["SHIPPING_RATE"], 10, 64)
	if err != nil || shippingRate < 0 {
		return nil, errors.New("SHIPPING_RATE should be a whole number in the currency's smallest unit")
	}

	return &App{
		Port:        envVars["SERVER_PORT"],
		LogLevel:    logLevel,
		Environment: environment,
		ClientURLs:  splitList(envVars["CLIENT_URLS"]),
		Payments: &Payments{
			SecretKey:         envVars["STRIPE_SECRET_KEY"],
			StoreURL:          strings.TrimRight(envVars["STORE_URL"], "/"),
			Currency:          strings.ToLower(envVars["CURRENCY"]),
			ShippingCountries: splitList(envVars["SHIPPING_COUNTRIES"]),
			ShippingRate:      shippingRate,
		},
	}, nil
}

func splitList(raw string) []string {
	parts := strings.Split(raw, ",")
	list := make([]string, 0, len(parts))
	for _, part := range parts {
		trimmed := strings.TrimSpace(part)
		if trimmed != "" {
			list = append(list, trimmed)
		}
	}

	return list
}
