package payments

import (
	"context"
	"fmt"

	"github.com/stripe/stripe-go/v87"

	"github.com/JDGarner/granola-store/server/internal/config"
	"github.com/JDGarner/granola-store/server/internal/domain"
)

const (
	successPath = "/order/success"
	// Reopens the basket so a customer who backs out of payment lands where they left off
	cancelPath = "/?basket=open"

	shippingDisplayName = "Standard delivery"
)

type Service struct {
	client *stripe.Client
	cfg    *config.Payments
}

func New(cfg *config.Payments) *Service {
	return &Service{
		client: stripe.NewClient(cfg.SecretKey),
		cfg:    cfg,
	}
}

// CreateCheckoutSession creates a Stripe-hosted payment page for the given items.
func (s *Service) CreateCheckoutSession(ctx context.Context, items []domain.CheckoutItem) (*domain.CheckoutSession, error) {
	lineItems := make([]*stripe.CheckoutSessionCreateLineItemParams, 0, len(items))
	for _, item := range items {
		lineItems = append(lineItems, &stripe.CheckoutSessionCreateLineItemParams{
			Quantity: stripe.Int64(item.Quantity),
			PriceData: &stripe.CheckoutSessionCreateLineItemPriceDataParams{
				Currency:   stripe.String(s.cfg.Currency),
				UnitAmount: stripe.Int64(item.Product.Price),
				ProductData: &stripe.CheckoutSessionCreateLineItemPriceDataProductDataParams{
					Name:        stripe.String(item.Product.Name),
					Description: stripe.String(item.Product.Size),
				},
			},
		})
	}

	session, err := s.client.V1CheckoutSessions.Create(ctx, &stripe.CheckoutSessionCreateParams{
		Mode:       stripe.String(stripe.CheckoutSessionModePayment),
		LineItems:  lineItems,
		SuccessURL: stripe.String(s.cfg.StoreURL + successPath),
		CancelURL:  stripe.String(s.cfg.StoreURL + cancelPath),
		ShippingAddressCollection: &stripe.CheckoutSessionCreateShippingAddressCollectionParams{
			AllowedCountries: stripe.StringSlice(s.cfg.ShippingCountries),
		},
		ShippingOptions: []*stripe.CheckoutSessionCreateShippingOptionParams{
			{
				ShippingRateData: &stripe.CheckoutSessionCreateShippingOptionShippingRateDataParams{
					Type:        stripe.String(stripe.ShippingRateTypeFixedAmount),
					DisplayName: stripe.String(shippingDisplayName),
					FixedAmount: &stripe.CheckoutSessionCreateShippingOptionShippingRateDataFixedAmountParams{
						Amount:   stripe.Int64(s.cfg.ShippingRate),
						Currency: stripe.String(s.cfg.Currency),
					},
				},
			},
		},
	})
	if err != nil {
		return nil, fmt.Errorf("failed to create stripe checkout session: %w", err)
	}

	return &domain.CheckoutSession{URL: session.URL}, nil
}
