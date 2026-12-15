package handlers

import (
	"context"

	"github.com/JDGarner/granola-store/server/internal/domain"
)

type Handlers struct {
	Product domain.ProductRepository

	Payments Payments
}

//go:generate moq -out ../handlers/mocks/payments_mock.go -pkg mocks . Payments

type Payments interface {
	CreateCheckoutSession(ctx context.Context, items []domain.CheckoutItem) (*domain.CheckoutSession, error)
}

func NewHandlers(product domain.ProductRepository, payments Payments) *Handlers {
	return &Handlers{
		Product:  product,
		Payments: payments,
	}
}
