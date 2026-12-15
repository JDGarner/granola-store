package handlers_test

import (
	"context"
	"encoding/json"
	stdErrors "errors"
	"net/http"
	"testing"

	"github.com/google/go-cmp/cmp"

	"github.com/JDGarner/granola-store/server/internal/domain"
	"github.com/JDGarner/granola-store/server/internal/handlers"
	"github.com/JDGarner/granola-store/server/internal/handlers/errors"
	"github.com/JDGarner/granola-store/server/internal/handlers/mocks"
	"github.com/JDGarner/granola-store/server/internal/handlers/testhelpers"
)

const checkoutEndpoint = "checkout"

func getProductMock() *mocks.ProductRepositoryMock {
	return &mocks.ProductRepositoryMock{
		GetProductFunc: func(ctx context.Context, slug string) (*domain.Product, error) {
			return testhelpers.Product, nil
		},
	}
}

func TestCreateCheckoutSession_HappyPath(t *testing.T) {
	expected := &domain.CheckoutSession{URL: "https://checkout.stripe.com/c/pay/cs_test_123"}

	productMock := getProductMock()
	paymentsMock := &mocks.PaymentsMock{
		CreateCheckoutSessionFunc: func(ctx context.Context, items []domain.CheckoutItem) (*domain.CheckoutSession, error) {
			return expected, nil
		},
	}

	h := &handlers.Handlers{Product: productMock, Payments: paymentsMock}

	reqBody := handlers.CreateCheckoutSessionParams{
		Items: []handlers.CheckoutItemParams{{Slug: testhelpers.Product.Slug, Quantity: 3}},
	}

	ctx, rec := testhelpers.SetupEchoContext(t, reqBody, checkoutEndpoint)
	if err := h.CreateCheckoutSession(ctx); err != nil {
		t.Fatalf("expected no error, got %v", err)
	}

	if rec.Code != http.StatusOK {
		t.Errorf("expected status %d, got %d", http.StatusOK, rec.Code)
	}

	var actual domain.CheckoutSession
	if err := json.Unmarshal(rec.Body.Bytes(), &actual); err != nil {
		t.Fatalf("failed to unmarshal response: %v", err)
	}

	if diff := cmp.Diff(expected, &actual); diff != "" {
		t.Errorf("checkout session mismatch (-want +got):\n%s", diff)
	}

	testhelpers.AssertRepoCalls(t, len(productMock.GetProductCalls()), 1, testhelpers.GetProductHandlerName)
	testhelpers.AssertRepoCalls(
		t,
		len(paymentsMock.CreateCheckoutSessionCalls()),
		1,
		testhelpers.CreateCheckoutSessionHandlerName,
	)

	// The price charged must come from the catalogue, not the request
	expectedItems := []domain.CheckoutItem{{Product: *testhelpers.Product, Quantity: 3}}
	if diff := cmp.Diff(expectedItems, paymentsMock.CreateCheckoutSessionCalls()[0].Items); diff != "" {
		t.Errorf("checkout items mismatch (-want +got):\n%s", diff)
	}
}

func TestCreateCheckoutSession_UnhappyPath(t *testing.T) {
	validItem := handlers.CheckoutItemParams{Slug: testhelpers.Product.Slug, Quantity: 1}

	type testCase struct {
		name           string
		reqBody        handlers.CreateCheckoutSessionParams
		setup          func() *handlers.Handlers
		wantStatus     int
		expectedErrMsg string
	}

	noCalls := func() *handlers.Handlers {
		return &handlers.Handlers{Product: &mocks.ProductRepositoryMock{}, Payments: &mocks.PaymentsMock{}}
	}

	tests := []testCase{
		{
			name:           "validation error - no items",
			reqBody:        handlers.CreateCheckoutSessionParams{},
			setup:          noCalls,
			wantStatus:     http.StatusBadRequest,
			expectedErrMsg: errors.Validation,
		},
		{
			name: "validation error - missing slug",
			reqBody: handlers.CreateCheckoutSessionParams{
				Items: []handlers.CheckoutItemParams{{Quantity: 1}},
			},
			setup:          noCalls,
			wantStatus:     http.StatusBadRequest,
			expectedErrMsg: errors.Validation,
		},
		{
			name: "validation error - quantity below minimum",
			reqBody: handlers.CreateCheckoutSessionParams{
				Items: []handlers.CheckoutItemParams{{Slug: testhelpers.Product.Slug, Quantity: 0}},
			},
			setup:          noCalls,
			wantStatus:     http.StatusBadRequest,
			expectedErrMsg: errors.Validation,
		},
		{
			name: "validation error - quantity above maximum",
			reqBody: handlers.CreateCheckoutSessionParams{
				Items: []handlers.CheckoutItemParams{{Slug: testhelpers.Product.Slug, Quantity: 13}},
			},
			setup:          noCalls,
			wantStatus:     http.StatusBadRequest,
			expectedErrMsg: errors.Validation,
		},
		{
			name: "validation error - same product listed twice",
			reqBody: handlers.CreateCheckoutSessionParams{
				Items: []handlers.CheckoutItemParams{validItem, validItem},
			},
			setup:          noCalls,
			wantStatus:     http.StatusBadRequest,
			expectedErrMsg: errors.Validation,
		},
		{
			name: "product not found",
			reqBody: handlers.CreateCheckoutSessionParams{
				Items: []handlers.CheckoutItemParams{{Slug: "not-a-product", Quantity: 1}},
			},
			setup: func() *handlers.Handlers {
				return &handlers.Handlers{
					Product: &mocks.ProductRepositoryMock{
						GetProductFunc: func(ctx context.Context, slug string) (*domain.Product, error) {
							return nil, domain.ErrProductNotFound
						},
					},
					Payments: &mocks.PaymentsMock{},
				}
			},
			wantStatus:     http.StatusNotFound,
			expectedErrMsg: errors.NotFound("product"),
		},
		{
			name: "internal server error from product repo",
			reqBody: handlers.CreateCheckoutSessionParams{
				Items: []handlers.CheckoutItemParams{validItem},
			},
			setup: func() *handlers.Handlers {
				return &handlers.Handlers{
					Product: &mocks.ProductRepositoryMock{
						GetProductFunc: func(ctx context.Context, slug string) (*domain.Product, error) {
							return nil, stdErrors.New("catalogue unavailable")
						},
					},
					Payments: &mocks.PaymentsMock{},
				}
			},
			wantStatus:     http.StatusInternalServerError,
			expectedErrMsg: errors.Getting("product"),
		},
		{
			name: "internal server error from payments",
			reqBody: handlers.CreateCheckoutSessionParams{
				Items: []handlers.CheckoutItemParams{validItem},
			},
			setup: func() *handlers.Handlers {
				return &handlers.Handlers{
					Product: getProductMock(),
					Payments: &mocks.PaymentsMock{
						CreateCheckoutSessionFunc: func(ctx context.Context, items []domain.CheckoutItem) (*domain.CheckoutSession, error) {
							return nil, stdErrors.New("stripe error")
						},
					},
				}
			},
			wantStatus:     http.StatusInternalServerError,
			expectedErrMsg: errors.Creating("checkout session"),
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			h := tt.setup()
			ctx, _ := testhelpers.SetupEchoContext(t, tt.reqBody, checkoutEndpoint)
			err := h.CreateCheckoutSession(ctx)
			testhelpers.AssertHTTPError(t, err, tt.wantStatus, tt.expectedErrMsg)
		})
	}
}
