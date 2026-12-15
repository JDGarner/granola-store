package store

import (
	"context"

	"github.com/JDGarner/granola-store/server/internal/domain"
)

// These prices are what customers are charged; the front end's copy in client/src/shared/catalog.ts is
// display only and must be kept in step. Names and prices are placeholders.
var catalogue = []domain.Product{
	{Slug: "banana-peanut-butter", Name: "Banana peanut butter granola", Size: "400g", Price: 1400},
	{Slug: "banana-almond-butter", Name: "Banana almond butter granola", Size: "400g", Price: 1400},
	{Slug: "banana-cinnamon", Name: "Banana cinnamon granola", Size: "400g", Price: 1400},
}

func (s *Store) GetProduct(_ context.Context, slug string) (*domain.Product, error) {
	product, ok := s.products[slug]
	if !ok {
		return nil, domain.ErrProductNotFound
	}

	return &product, nil
}
