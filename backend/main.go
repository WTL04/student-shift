package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"time"
)

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(v); err != nil {
		log.Printf("write json: %v", err)
	}
}

func main() {
	// handler/router, handles http request, runs app logic, and writes http response
	mux := http.NewServeMux()

	// listens on port and handles tcp
	server := &http.Server{
		Addr:         ":8080",
		ReadTimeout:  10 * time.Second,
		WriteTimeout: 10 * time.Second,
		Handler:      mux,
	}

	// root health check

	// server listening with error checking
	fmt.Println("Listening on", server.Addr)
	log.Fatal(server.ListenAndServe())
}
