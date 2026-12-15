package domain

type CheckoutItem struct {
	Product  Product
	Quantity int64
}

type CheckoutSession struct {
	// URL is the hosted payment page the customer is redirected to
	URL string `json:"url"`
}
