# =========================
# Stage 1: Build the binary
# =========================
FROM golang:1.26 AS builder

WORKDIR /app

COPY go.mod go.sum Makefile ./
RUN make dep

COPY . .

RUN make build

# =========================
# STAGE 2: runtime
# =========================
FROM alpine:3.22

# The server calls Stripe over HTTPS
RUN apk add --no-cache ca-certificates

RUN addgroup -g 1000 -S appgroup && adduser -u 1000 -S appuser -G appgroup

RUN mkdir /app && chown appuser:appgroup /app
WORKDIR /app

COPY --from=builder /app/granola-store-server /app/granola-store-server

USER appuser

ENTRYPOINT ["/app/granola-store-server"]
