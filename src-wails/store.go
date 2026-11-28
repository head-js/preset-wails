package main

import (
	"fmt"
	"os"
	"path/filepath"

	"github.com/wailsapp/wails/v3/pkg/services/kvstore"
)

func newStore() (*kvstore.KVStoreService, error) {
	homeDir, err := os.UserHomeDir()
	if err != nil {
		return nil, fmt.Errorf("locate user home dir: %w", err)
	}
	dir := filepath.Join(homeDir, ".preset-wails")
	// kvstore.Save does not create parent directories.
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, fmt.Errorf("create config dir %q: %w", dir, err)
	}
	return kvstore.NewWithConfig(&kvstore.Config{
		Filename: filepath.Join(dir, "store.json"),
		AutoSave: true,
	}), nil
}
