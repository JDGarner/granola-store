# Granola Store Server

Go server for the granola store, using Echo for HTTP routing and Stripe Checkout for payments. There is no database yet: the product catalogue is held in memory and orders live in Stripe.

### Endpoints

- `GET /v1/health`
- `POST /v1/checkout` takes `{"items": [{"slug": "banana-cinnamon", "quantity": 2}]}`, prices the basket from the server's own catalogue and returns `{"url": "..."}`, the Stripe payment page to send the customer to.

### Development

#### Prerequisite files:
- `.env` (copy `.env.example` and fill in `STRIPE_SECRET_KEY` with a Stripe test mode key)

#### Setup:
```
make dep
```

#### Run:
```
make run
```

The front end's dev server (`npm run dev` in `client/`) calls this server on the port in `client/.env.development`.

#### Lint:
```
make lint
```

#### Tests:
```
make test
```

#### Generate mocks:
```
make mocks
```

### Prices

Prices charged at checkout come from `internal/store/product.go`. The front end's `client/src/shared/catalog.ts` is display only, so change both together.
