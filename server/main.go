package main

import (
	"context"
	"fmt"
	"log/slog"
	"os"
	"os/signal"
	"syscall"

	"github.com/JDGarner/granola-store/server/internal/app"
	"github.com/JDGarner/granola-store/server/internal/config"
	"github.com/JDGarner/granola-store/server/internal/services/payments"
	"github.com/JDGarner/granola-store/server/internal/store"
)

func main() {
	err := run()
	if err != nil {
		slog.Error("run failed", slog.Any("error", err))
		os.Exit(1)
	}

	slog.Info("shutting down gracefully...")
}

func run() error {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	cfg, err := config.ParseEnv()
	if err != nil {
		return fmt.Errorf("failed to parse env: %v", err)
	}

	logger := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
		Level: cfg.LogLevel,
	}))
	slog.SetDefault(logger)

	return app.Run(ctx, cfg, app.Dependencies{
		Store:    store.New(),
		Payments: payments.New(cfg.Payments),
	})
}
