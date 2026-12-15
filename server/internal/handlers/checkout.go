package handlers

import (
	stdErrors "errors"
	"net/http"

	"github.com/labstack/echo/v4"

	"github.com/JDGarner/granola-store/server/internal/domain"
	"github.com/JDGarner/granola-store/server/internal/handlers/errors"
)

const (
	productResource         = "product"
	checkoutSessionResource = "checkout session"
)

type CheckoutItemParams struct {
	Slug string `json:"slug" validate:"required"`
	// The upper limit matches MAX_QTY in the front end's basket
	Quantity int64 `json:"quantity" validate:"required,min=1,max=12"`
}

type CreateCheckoutSessionParams struct {
	Items []CheckoutItemParams `json:"items" validate:"required,min=1,unique=Slug,dive"`
}

// CreateCheckoutSession prices the basket from the server's own catalogue, so the amount charged
// never depends on anything the browser sends beyond product slugs and quantities.
func (h *Handlers) CreateCheckoutSession(e echo.Context) error {
	ctx := e.Request().Context()

	var params CreateCheckoutSessionParams
	if err := bindAndValidate(e, &params); err != nil {
		return err
	}

	items := make([]domain.CheckoutItem, 0, len(params.Items))
	for _, item := range params.Items {
		product, err := h.Product.GetProduct(ctx, item.Slug)
		if err != nil {
			if stdErrors.Is(err, domain.ErrProductNotFound) {
				return httpError(http.StatusNotFound, errors.NotFound(productResource), err)
			}

			return httpError(http.StatusInternalServerError, errors.Getting(productResource), err)
		}

		items = append(items, domain.CheckoutItem{
			Product:  *product,
			Quantity: item.Quantity,
		})
	}

	session, err := h.Payments.CreateCheckoutSession(ctx, items)
	if err != nil {
		return httpError(http.StatusInternalServerError, errors.Creating(checkoutSessionResource), err)
	}

	return e.JSON(http.StatusOK, session)
}
