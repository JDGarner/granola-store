package errors

import "fmt"

const (
	Validation         = "validation failed"
	InvalidRequestBody = "invalid request body"
)

func Getting(resource string) string {
	return fmt.Sprintf("Error getting %s", resource)
}

func Creating(resource string) string {
	return fmt.Sprintf("Error creating %s", resource)
}

func NotFound(resource string) string {
	return fmt.Sprintf("%s not found", resource)
}
