package app

import (
	"context"
	"log/slog"

	"github.com/JDGarner/granola-store/server/internal/config"
	"github.com/JDGarner/granola-store/server/internal/handlers"
	"github.com/JDGarner/granola-store/server/internal/server"
	"github.com/JDGarner/granola-store/server/internal/store"
)

type Dependencies struct {
	Store    *store.Store
	Payments handlers.Payments
}

func Run(ctx context.Context, cfg *config.App, deps Dependencies) (err error) {
	h := handlers.NewHandlers(deps.Store, deps.Payments)

	svr := server.New(h, cfg)
	serverErr := make(chan error, 1)

	go func() {
		serverErr <- svr.Start()
	}()

	// blocks until signal received (e.g. by ctrl+C or process killed) OR server error
	select {
	case <-ctx.Done():
		slog.Info("context cancelled")
	case svrErr := <-serverErr:
		err = svrErr
	}

	shutdownErr := svr.Stop()
	if shutdownErr != nil {
		slog.Error("server shutdown error", slog.Any("error", shutdownErr))
	}

	return err
}
