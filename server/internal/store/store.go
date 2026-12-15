package store

import "github.com/JDGarner/granola-store/server/internal/domain"

// Store holds the product catalogue in memory. There is no database yet: orders live in Stripe.
type Store struct {
	products map[string]domain.Product
}

func New() *Store {
	products := make(map[string]domain.Product, len(catalogue))
	for _, product := range catalogue {
		products[product.Slug] = product
	}

	return &Store{products: products}
}
