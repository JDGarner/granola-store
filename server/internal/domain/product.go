package domain

import (
	"context"
	"errors"
)

var ErrProductNotFound = errors.New("product not found")

//go:generate moq -out ../handlers/mocks/product_mock.go -pkg mocks . ProductRepository

type ProductRepository interface {
	GetProduct(ctx context.Context, slug string) (*Product, error)
}

type Product struct {
	Slug string
	Name string
	Size string
	// Price is in the currency's smallest unit (e.g. cents)
	Price int64
}
